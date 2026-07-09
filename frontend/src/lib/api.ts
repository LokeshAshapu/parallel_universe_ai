export interface SimulatePayload {
  decision: string;
  age: number;
  country: string;
  occupation: string;
  skills: string;
  goals: string;
  risk_tolerance: string;
  time_horizon: string;
  simulation_mode: string;
}

export interface Simulation {
  id: string;
  created_at: string;
  decision: string;
  age: number;
  country: string;
  occupation: string;
  skills: string;
  goals: string;
  risk_tolerance: string;
  time_horizon: string;
  simulation_mode: string;
  status: string;
  decision_score?: number;
  recommended_timeline?: string;
  timelines?: any;
}

const getApiUrl = () => {
  if (typeof window !== "undefined") {
    // If NEXT_PUBLIC_API_URL is configured, use it. Otherwise, assume local port 8000
    const envUrl = process.env.NEXT_PUBLIC_API_URL;
    if (envUrl) return envUrl;
    return `${window.location.protocol}//${window.location.hostname}:8000`;
  }
  return "http://localhost:8000";
};

export const API_URL = getApiUrl();

/**
 * Custom progressive JSON parser that completes incomplete JSON syntax dynamically.
 * Enables real-time rendering of partial timeline data.
 */
export function parsePartialJson(jsonStr: string): any {
  let cleaned = jsonStr.trim();
  if (!cleaned) return null;

  // Clean markdown tags
  if (cleaned.startsWith("```json")) {
    cleaned = cleaned.substring(7);
  }
  if (cleaned.endsWith("```")) {
    cleaned = cleaned.substring(0, cleaned.length - 3);
  }
  cleaned = cleaned.trim();

  let isString = false;
  let escaped = false;
  const stack: string[] = [];

  for (let i = 0; i < cleaned.length; i++) {
    const char = cleaned[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (char === "\\") {
      escaped = true;
      continue;
    }
    if (char === '"') {
      isString = !isString;
      continue;
    }
    if (!isString) {
      if (char === "{" || char === "[") {
        stack.push(char);
      } else if (char === "}") {
        if (stack[stack.length - 1] === "{") stack.pop();
      } else if (char === "]") {
        if (stack[stack.length - 1] === "[") stack.pop();
      }
    }
  }

  let completion = "";
  if (isString) completion += '"';

  // Close open brackets/objects in LIFO order
  for (let i = stack.length - 1; i >= 0; i--) {
    const open = stack[i];
    if (open === "{") {
      completion += "}";
    } else if (open === "[") {
      completion += "]";
    }
  }

  // Attempt to parse
  try {
    return JSON.parse(cleaned + completion);
  } catch (e) {
    // Attempt cleaning trailing commas
    try {
      let trimmed = cleaned;
      if (trimmed.endsWith(",")) {
        trimmed = trimmed.slice(0, -1);
      }
      return JSON.parse(trimmed + completion);
    } catch (e2) {
      // Return null if syntax is too raw to build
      return null;
    }
  }
}

/**
 * Initiates SSE stream via POST request. Reads and parses lines progressively.
 */
export async function streamSimulation(
  payload: SimulatePayload,
  onStatus: (status: string, message: string) => void,
  onChunk: (partialData: any) => void,
  onComplete: (simulationId: string) => void,
  onError: (err: string) => void
) {
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (typeof window !== "undefined") {
      const localKey = localStorage.getItem("nvidia_api_key");
      const localModel = localStorage.getItem("nvidia_model");
      if (localKey) {
        headers["X-Nvidia-Key"] = localKey;
      }
      if (localModel) {
        headers["X-Nvidia-Model"] = localModel;
      }
    }

    const response = await fetch(`${API_URL}/api/simulate`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Server returned HTTP ${response.status}: ${response.statusText}`);
    }

    if (!response.body) {
      throw new Error("No response body available for streaming.");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let accumulatedText = "";
    let accumulatedJsonBuffer = "";

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      accumulatedText += decoder.decode(value, { stream: true });
      const lines = accumulatedText.split("\n");
      
      // Keep the last incomplete line in the buffer
      accumulatedText = lines.pop() || "";

      for (const line of lines) {
        if (line.startsWith("data: ")) {
          const rawData = line.substring(6).trim();
          if (!rawData) continue;

          try {
            const parsed = JSON.parse(rawData);
            
            if (parsed.type === "status") {
              onStatus(parsed.status, parsed.message);
            } else if (parsed.type === "timeline_chunk") {
              accumulatedJsonBuffer += parsed.chunk;
              const partialObj = parsePartialJson(accumulatedJsonBuffer);
              if (partialObj) {
                onChunk(partialObj);
              }
            } else if (parsed.type === "complete") {
              onComplete(parsed.simulation_id);
            }
          } catch (err) {
            console.error("Error parsing stream event line:", err);
          }
        }
      }
    }
  } catch (err: any) {
    onError(err?.message || "An unknown network error occurred.");
  }
}

/**
 * Fetches all past simulations from the backend.
 */
export async function getSimulations(): Promise<Simulation[]> {
  const response = await fetch(`${API_URL}/api/simulations`);
  if (!response.ok) throw new Error("Failed to fetch historical simulations.");
  return response.json();
}

/**
 * Fetches details of a single simulation.
 */
export async function getSimulation(id: string): Promise<Simulation> {
  const response = await fetch(`${API_URL}/api/simulations/${id}`);
  if (!response.ok) throw new Error("Failed to fetch simulation details.");
  return response.json();
}

/**
 * Deletes a simulation by ID.
 */
export async function deleteSimulation(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/api/simulations/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to delete simulation.");
}
