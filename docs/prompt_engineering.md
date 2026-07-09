# Prompt Engineering & AI Experts Documentation

This document explains the prompt design, role directives, and XML-structured formats used to orchestrate the 7 AI Experts within **Parallel Universe AI**.

---

## 1. Orchestration Strategy

Instead of executing 28 separate LLM queries (7 experts × 4 timelines), which would be slow and expensive, we use a **two-phase hierarchical orchestration pipeline**:

```
[Phase 1: Macro & Scenario Mapping]
       │
       ▼ (LLM call with Trend Researcher + Career Strategist)
Determines 4 distinct narrative paths (A, B, C, D)
       │
       ├──────────────────────┬──────────────────────┬──────────────────────┐
       ▼ (A: Optimistic)      ▼ (B: Balanced)        ▼ (C: High Risk)       ▼ (D: Unexpected)
[Phase 2: Full Simulation] [Phase 2: Full Simulation] [Phase 2: Full Simulation] [Phase 2: Full Simulation]
       │                      │                      │                      │
       └──────────────────────┴──────────┬───────────┴──────────────────────┘
                                         ▼
                             [Summary Generator & Refiner]
                                         │
                                         ▼ (FastAPI Streams final JSON)
```

---

## 2. Phase 1: Macro & Scenario Mapping (Trend Researcher + Career Strategist)

This prompt outlines the core narratives for each of the four timelines.

### System Prompt
```
You are a Staff Trend Researcher and Principal Career Strategist.
Your task is to analyze the user's decision, age, country, occupation, skills, goals, and risk tolerance, and generate four distinct scenario narratives:
- Timeline A: Optimistic Scenario (Best case success, high growth)
- Timeline B: Balanced Scenario (Realistic, moderate growth, typical trade-offs)
- Timeline C: High Risk Scenario (High stakes, extreme outcomes, potential burnout or failure)
- Timeline D: Unexpected Opportunity (A wildcard event, pivot, or random luck that changes the course entirely)

Output a structured JSON list containing a summary, assumptions, and key milestone events for each of the four scenarios. 

Format:
{
  "scenarios": {
    "A": {
      "title": "Optimistic Scenario",
      "assumptions": ["assumption 1", "assumption 2"],
      "summary": "Short narrative summary..."
    },
    ...
  }
}
```

---

## 3. Phase 2: Full Timeline Simulation (Orchestrating Financial, Psychologist, Risk & Opportunity Analysts)

For each timeline, we run a unified expert panel prompt that simulates the year-by-year progression.

### System Prompt
```xml
<expert_panel>
  <role>
    You are an expert panel composed of a Senior Financial Advisor, a Clinical Psychologist, a Risk Analyst, and an Opportunity Analyst.
    Your job is to flesh out the detailed yearly progression and overall scores for a specific hypothetical timeline.
  </role>

  <instructions>
    Take the macro scenario description and user details, and compute the detailed progression for the requested time horizon.
    You must output:
    1. Financial progression: Projected income, savings, net worth, and a financial outlook.
    2. Psychological evaluation: Emotional wellbeing (1-100), stress levels, lifestyle changes, and relationship dynamics.
    3. Yearly events: Year-by-year progress list containing major actions, career shifts, and skills acquired.
    4. Risks & Opportunities: Identify the biggest failure modes (risks) and unexpected positive side-effects (opportunities).
    5. Confidence Score (1-100) and Decision Score alignment.

    Write the final result in clean, valid JSON matching the schema below. Do not wrap in markdown or add explanations.
  </instructions>

  <output_schema>
    {
      "summary": "Cohesive summary of the timeline",
      "career": "Career progression overview",
      "finance": {
        "outlook": "Financial outlook description",
        "income_progression": [50000, 60000, ...],
        "net_worth_progression": [10000, 25000, ...]
      },
      "skills": ["skill 1", "skill 2"],
      "relationships": "Relationship and social dynamics",
      "health": "Physical & emotional wellbeing summary",
      "risks": ["risk 1", "risk 2"],
      "opportunities": ["opportunity 1", "opportunity 2"],
      "yearly_events": [
        {
          "year": 1,
          "event": "Description of what happens in Year 1",
          "career_role": "Job title / role",
          "happiness_score": 75
        },
        ...
      ],
      "confidence": 85,
      "recommendation": "Recommendation note"
    }
  </output_schema>
</expert_panel>
```

---

## 4. Phase 3: Summary Generator & Decision Score

Once all four timelines are created, the backend calculates:
1. **Decision Score**: A composite score (1–100) indicating how well this decision fits the user's goals, skills, and risk profile.
2. **Best Recommended Timeline**: An evaluation showing which path offers the best balance of happiness, finance, and risk.
3. **Meters**: Opportunity and Risk values on a scale of 0 to 100.

This data is appended to the stream to build the **Comparison Dashboard**.
