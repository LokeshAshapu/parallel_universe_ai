import time
from typing import Dict, Any, Generator

def get_timeline_event_details(
    key: str,
    mode: str,
    y: int,
    decision: str,
    country: str,
    occupation: str,
    skills_list: list,
    goals: str,
    age: int
) -> tuple:
    """
    Returns (role, event_desc, is_pivot, pivot_desc)
    """
    # Clean up decision text
    dec_clean = decision.strip()
    if dec_clean.lower().startswith("what if i "):
        dec_clean = dec_clean[10:]
    elif dec_clean.lower().startswith("what if "):
        dec_clean = dec_clean[8:]
    if dec_clean.endswith("."):
        dec_clean = dec_clean[:-1]
    if dec_clean.endswith("?"):
        dec_clean = dec_clean[:-1]
    dec_clean = dec_clean.strip()

    skill0 = skills_list[0] if len(skills_list) > 0 else "Design Engineering"
    skill1 = skills_list[1] if len(skills_list) > 1 else "System Architecture"
    skill_last = skills_list[-1] if len(skills_list) > 0 else "Leadership"

    # Default fallback
    role = "Specialist"
    event_desc = f"Year {y}: You continue executing your plan to {dec_clean} in {country}."
    is_pivot = False
    pivot_desc = None

    # Handle Career / General
    if mode in ["career", "general"]:
        if key == "A":
            if y == 1:
                role = f"Junior {skill0}"
                event_desc = f"You take the plunge to {dec_clean} in {country}. You land an entry role at a progressive firm, leveraging your background as {occupation} to stand out."
                is_pivot = True
                pivot_desc = "Initiated Pivot"
            elif y == 2:
                role = f"Associate {skill0}"
                event_desc = f"Mastering {skill0}, you lead the design phase of a high-profile product. Your project gets approved and gains regional visibility."
            elif y == 3:
                role = f"Senior {skill0}"
                event_desc = f"You secure a major promotion to a Senior role in {country}. You negotiate stock options and a 25% salary bump, proving your domain expertise."
                is_pivot = True
                pivot_desc = "Senior Promotion"
            elif y == 4:
                role = f"Senior {skill0}"
                event_desc = f"You lead a cross-functional squad of 6. Your team delivers a high-impact solution, cementing your reputation in the local market."
            elif y == 5:
                role = f"Lead {skill0}"
                event_desc = f"Five-year mark: You transition to a Lead role. You start mentoring junior peers and directing technical architecture decisions."
                is_pivot = True
                pivot_desc = "Tech Lead Role"
            elif y == 6:
                role = f"Lead {skill0}"
                event_desc = f"You are invited to speak at a major industry conference in {country}, presenting on {skill0} best practices."
            elif y == 7:
                role = "Director of Engineering"
                event_desc = f"A prominent tech company headhunts you for a Director-level role. Your compensation increases significantly as you take charge of strategy."
                is_pivot = True
                pivot_desc = "Director Position"
            elif y == 8:
                role = "Director of Engineering"
                event_desc = f"You successfully manage a division-level transition, introducing modern workflows and driving massive cost savings."
            elif y == 9:
                role = "Director of Engineering"
                event_desc = f"Your early equity options begin to vest significantly, establishing a solid capital base and financial freedom."
            else:
                role = "VP of Engineering"
                event_desc = f"You achieve the peak of this timeline: establishing yourself as a VP in {country}, directly aligned with your goal to {goals}."
                is_pivot = True
                pivot_desc = "VP Executive Role"
        elif key == "B":
            if y == 1:
                role = f"Junior {skill0}"
                event_desc = f"You begin a stable transition to {dec_clean} in {country}. You secure a steady, entry-level role matching your {occupation} background."
            elif y == 2:
                role = f"Associate {skill0}"
                event_desc = f"You establish stable work routines, successfully integrating into the local team and learning organizational systems."
            elif y == 3:
                role = f"Associate {skill0}"
                event_desc = f"You receive a standard salary raise. You focus on acquiring certifications in {skill0} to stay competitive."
                is_pivot = True
                pivot_desc = "Certified Specialist"
            elif y == 4:
                role = f"Mid-level {skill0}"
                event_desc = f"You get promoted to a mid-level role. You manage standard projects with predictable hours and solid work-life balance."
            elif y == 5:
                role = f"Mid-level {skill0}"
                event_desc = f"Five-year milestone: You enjoy comfortable, predictable hours and a solid circle of peers. Compounding savings grow steadily."
            elif y == 6:
                role = f"Senior {skill0}"
                event_desc = f"You participate in company-sponsored training to update your technical toolkit, learning {skill1}."
            elif y == 7:
                role = f"Senior {skill0}"
                event_desc = f"You receive a promotion to Senior, raising your responsibilities and compensation. You manage a small team."
                is_pivot = True
                pivot_desc = "Promotion to Senior"
            elif y == 8:
                role = f"Senior {skill0}"
                event_desc = f"You successfully navigate corporate restructurings, maintaining your position and reputation as a reliable expert."
            elif y == 9:
                role = f"Lead {skill0}"
                event_desc = f"You focus on steady wealth accumulation, benefiting from company pension matches and low workplace stress."
            else:
                role = f"Lead {skill0}"
                event_desc = f"10 years of steady progression. You enjoy a highly comfortable plateau with stable financial growth and ample personal time."
                is_pivot = True
                pivot_desc = "10yr Plateau"
        elif key == "C":
            if y == 1:
                role = f"Founding {skill0}"
                event_desc = f"You jump into {dec_clean} by joining a high-stakes, pre-seed startup in {country} as the founding engineer."
                is_pivot = True
                pivot_desc = "Joined Pre-seed"
            elif y == 2:
                role = f"Founding {skill0}"
                event_desc = f"Extreme work hours (80+ hours/week). You acquire skills at breakneck speed, but your stress levels and burnout risk skyrocket."
            elif y == 3:
                role = "Sabbatical / Consultant"
                event_desc = f"Setback: The startup runs out of cash. You face salary delays and severe burnout, forcing you to take a brief sabbatical to recover."
                is_pivot = True
                pivot_desc = "Burnout Sabbatical"
            elif y == 4:
                role = f"Lead {skill0}"
                event_desc = f"Rebounding, you negotiate a high-equity, low-salary role at a competing early-stage venture in {country}."
            elif y == 5:
                role = "VP of Technology"
                event_desc = f"High stakes payoff! The new venture raises a massive Series A round, valuing your equity package significantly."
                is_pivot = True
                pivot_desc = "Series A Payoff"
            elif y == 6:
                role = "VP of Technology"
                event_desc = f"Heavy workload as the team scales. You manage high-stakes client relationships and architecture under tight deadlines."
            elif y == 7:
                role = "VP of Technology"
                event_desc = f"Internal co-founder conflicts and market shifts create severe stress, forcing you to step up as a key mediator."
            elif y == 8:
                role = "VP of Technology"
                event_desc = f"You execute a secondary sale of your vested stock options, securing a large lump sum of capital."
                is_pivot = True
                pivot_desc = "Secondary Stock Sale"
            elif y == 9:
                role = "Independent Consultant"
                event_desc = f"You transition to an independent consultant, charging high day-rates to high-growth tech startups in {country}."
            else:
                role = "Managing Director"
                event_desc = f"You reach a successful financial endpoint, but mild chronic fatigue prompts you to shift to passive income strategies."
                is_pivot = True
                pivot_desc = "Shift to Passive"
        elif key == "D":
            if y == 1:
                role = f"Junior {skill0}"
                event_desc = f"You set out on the path of {dec_clean} in {country}, starting in a traditional corporate capacity."
            elif y == 2:
                role = f"Associate {skill0}"
                event_desc = f"A chance encounter at a local design meetup introduces you to a new disruptive application in {skill1}."
                is_pivot = True
                pivot_desc = "Chance Encounter"
            elif y == 3:
                role = "Creative Technologist"
                event_desc = f"You make a radical career pivot, applying your {skill0} skills to a completely different sector like EdTech or Web3."
                is_pivot = True
                pivot_desc = "Radical Pivot"
            elif y == 4:
                role = "Creative Technologist"
                event_desc = f"Developing a niche solution in this new sector, you gain traction and attention from unconventional players."
            elif y == 5:
                role = "R&D Lead"
                event_desc = f"You receive a unique research grant or fellowship, allowing you to develop a hybrid application of {skill0}."
            elif y == 6:
                role = "Nomadic Consultant"
                event_desc = f"You relocate to a digital nomad hub (e.g. Barcelona or Lisbon), adapting to a highly flexible remote working model."
                is_pivot = True
                pivot_desc = "Digital Nomad Shift"
            elif y == 7:
                role = "Nomadic Consultant"
                event_desc = f"A random viral post about your project brings a massive inflow of contract offers from international clients."
            elif y == 8:
                role = "Innovation Partner"
                event_desc = f"You partner with an international brand, co-developing a patented tool or methodology based on your design background."
                is_pivot = True
                pivot_desc = "Patented Tool Deal"
            elif y == 9:
                role = "Guest Lecturer"
                event_desc = f"You are invited to guest-lecture at a prominent university, sharing your wildcard journey and insights."
            else:
                role = "Chief Innovation Officer"
                event_desc = f"You find yourself in a highly fulfilling, creative leadership role you never could have planned at the start."
                is_pivot = True
                pivot_desc = "CIO Dream Role"

    # Handle Startup Mode
    elif mode == "startup":
        if key == "A":
            if y == 1:
                role = "Founder & CEO"
                event_desc = f"You launch your own startup in {country} based on {dec_clean}, bootstrapping the initial MVP with your background as {occupation}."
                is_pivot = True
                pivot_desc = "Launched Startup"
            elif y == 2:
                role = "Founder & CEO"
                event_desc = f"Product-Market Fit achieved! You sign your first 10 enterprise clients in {country}, using {skill0} to build a stellar product."
                is_pivot = True
                pivot_desc = "Product-Market Fit"
            elif y == 3:
                role = "CEO & Co-Founder"
                event_desc = f"You raise a $1.2M seed round from top-tier VCs in {country}. You hire your first 8 engineers."
            elif y == 4:
                role = "CEO & Co-Founder"
                event_desc = f"Scaling up operations. Your SaaS platform gains widespread traction, and your annual recurring revenue (ARR) hits $1M."
            elif y == 5:
                role = "CEO & Co-Founder"
                event_desc = f"Series A funding secured! You close a $8M round to expand internationally, establishing an office in the US."
                is_pivot = True
                pivot_desc = "Series A Funding"
            elif y == 6:
                role = "Scaleup CEO"
                event_desc = f"Leading a team of 50+. You manage executive hires and align organizational strategy with your goals: {goals}."
            elif y == 7:
                role = "Scaleup CEO"
                event_desc = f"Your company is featured in major business publications. Your leadership and {skill0} skills are highly praised."
            elif y == 8:
                role = "Scaleup CEO"
                event_desc = f"Strategic partnership with a major global corporation doubles your transaction volume overnight."
            elif y == 9:
                role = "Founder & Board Member"
                event_desc = f"Negotiating acquisition talks. You prepare the company for a major exit or IPO."
                is_pivot = True
                pivot_desc = "Acquisition Talks"
            else:
                role = "Angel Investor / Founder"
                event_desc = f"Your startup is acquired for $45M! You achieve your goal of {goals} with substantial wealth and influence."
                is_pivot = True
                pivot_desc = "Acquisition Exit"
        elif key == "B":
            if y == 1:
                role = "Solo Founder"
                event_desc = f"You begin a lean startup journey around {dec_clean} in {country}. You focus on building a self-funded business."
            elif y == 2:
                role = "Bootstrapping Founder"
                event_desc = f"You launch the MVP. You acquire standard local clients, maintaining a low-stress, steady pace."
            elif y == 3:
                role = "Owner-Operator"
                event_desc = f"The business reaches profitability. You pay yourself a stable salary and hire your first part-time contractor."
                is_pivot = True
                pivot_desc = "Reached Profitability"
            elif y == 4:
                role = "Owner-Operator"
                event_desc = f"Steady organic growth. You focus on customer retention and solid unit economics rather than hyper-scaling."
            elif y == 5:
                role = "Boutique Owner"
                event_desc = f"Five-year mark: Your startup hits a comfortable plateau, generating $150k in annual profit. You enjoy excellent work-life balance."
                is_pivot = True
                pivot_desc = "Boutique Scale"
            elif y == 6:
                role = "Boutique Owner"
                event_desc = f"You automate operations using modern tools, allowing you to work only 25 hours a week."
            elif y == 7:
                role = "Boutique Owner"
                event_desc = f"You expand your product line slightly, integrating {skill0} features based on client requests."
            elif y == 8:
                role = "Boutique Owner"
                event_desc = f"You participate in local business communities, mentoring other founders in {country}."
            elif y == 9:
                role = "Boutique Owner"
                event_desc = f"A stable, reliable asset. The company continues to fund your personal savings and lifestyle goals."
            else:
                role = "Business Owner / Consultant"
                event_desc = f"10 years of successful self-employment. You have a highly respected local reputation and steady income."
                is_pivot = True
                pivot_desc = "10yr Anniversary"
        elif key == "C":
            if y == 1:
                role = "Venture Founder"
                event_desc = f"You launch your startup with a co-founder, raising $500k in high-pressure pre-seed debt in {country}."
                is_pivot = True
                pivot_desc = "Pre-seed Raise"
            elif y == 2:
                role = "Venture Founder"
                event_desc = f"Fierce competition. You spend 18-hour days programming and pitching. Burnout risk peaks."
            elif y == 3:
                role = "Hustling Founder"
                event_desc = f"Disaster strikes. Your co-founder leaves, and cash is depleted. You face a hard pivot or bankruptcy."
                is_pivot = True
                pivot_desc = "Co-Founder Dispute"
            elif y == 4:
                role = "Hustling Founder"
                event_desc = f"You buy out the co-founder, salvage the IP, and pivot the business model to target a new enterprise market."
            elif y == 5:
                role = "CEO & Solo Founder"
                event_desc = f"Success! The pivot pays off and you raise a $2M bridge round. The startup's valuation bounces back."
                is_pivot = True
                pivot_desc = "VC Bridge Round"
            elif y == 6:
                role = "CEO & Solo Founder"
                event_desc = f"Aggressive marketing and sales. High pressure to deliver 3x year-on-year growth."
            elif y == 7:
                role = "CEO & Solo Founder"
                event_desc = f"A major client threatens lawsuits over service downtime, forcing a high-stakes legal settlement."
            elif y == 8:
                role = "CEO & Solo Founder"
                event_desc = f"A strategic acquisition offer comes in, but you reject it, betting on a larger future exit."
            elif y == 9:
                role = "CEO & Solo Founder"
                event_desc = f"The market undergoes a correction. You execute layoffs to keep the company afloat."
                is_pivot = True
                pivot_desc = "Market Correction"
            else:
                role = "Acquired Founder"
                event_desc = f"After a decade of intense volatility, you sell the company. You are wealthy but emotionally exhausted."
                is_pivot = True
                pivot_desc = "Startup Exit"
        elif key == "D":
            if y == 1:
                role = "Creative Founder"
                event_desc = f"You launch an experimental startup based on {dec_clean}, focusing on a niche community."
            elif y == 2:
                role = "Creative Founder"
                event_desc = f"A random video showcasing your prototype goes viral, attracting users from a completely unexpected industry."
                is_pivot = True
                pivot_desc = "Went Viral"
            elif y == 3:
                role = "Pivot Director"
                event_desc = f"You pivot your startup to serve this new community, integrating {skill_last} into your core offering."
                is_pivot = True
                pivot_desc = "Product Pivot"
            elif y == 4:
                role = "B2B SaaS CEO"
                event_desc = f"Your new focus takes off. You receive inbound interest from global partners in major tech hubs."
            elif y == 5:
                role = "B2B SaaS CEO"
                event_desc = f"You close a strategic partnership with a massive conglomerate, licensing your core tech globally."
                is_pivot = True
                pivot_desc = "Global Licensing Deal"
            elif y == 6:
                role = "Innovation Specialist"
                event_desc = f"You transition to a remote-first operation, relocating to a creative hub like Bali or Lisbon."
            elif y == 7:
                role = "Innovation Specialist"
                event_desc = f"You launch a non-profit arm of your startup, giving back to under-represented creators in {country}."
            elif y == 8:
                role = "Advisory Board Member"
                event_desc = f"A larger tech company acquires a majority stake, allowing you to step down from daily operations."
                is_pivot = True
                pivot_desc = "Partial Acquisition"
            elif y == 9:
                role = "Advisory Board Member"
                event_desc = f"You leverage your freedom to travel and write a book on non-traditional entrepreneurship."
            else:
                role = "Serial Creator"
                event_desc = f"You manage a portfolio of micro-startups, living an adventurous, highly satisfying lifestyle."
                is_pivot = True
                pivot_desc = "Serial Freedom"

    # Handle Finance Mode
    elif mode == "finance":
        if key == "A":
            if y == 1:
                role = "Asset Analyst"
                event_desc = f"You execute your decision to {dec_clean} in {country}, dedicating 30% of your earnings to high-growth assets."
            elif y == 2:
                role = "Portfolio Manager"
                event_desc = f"You launch a proprietary trading algorithm based on {skill0}, which beats the market by 15%."
                is_pivot = True
                pivot_desc = "Algo Launch"
            elif y == 3:
                role = "Portfolio Manager"
                event_desc = f"A major investment in crypto and index funds pays off. Your net worth crosses the $100k mark."
            elif y == 4:
                role = "Wealth Consultant"
                event_desc = f"You gain a reputation in {country} for macro-finance consulting, picking up high-net-worth clients."
            elif y == 5:
                role = "Fund Manager"
                event_desc = f"You raise external capital, launching a private micro-fund to pool local resources."
                is_pivot = True
                pivot_desc = "Fund Launch"
            elif y == 6:
                role = "Fund Manager"
                event_desc = f"Your fund is recognized for outstanding risk-adjusted returns, attracting institutional interest."
            elif y == 7:
                role = "CIO (Family Office)"
                event_desc = f"A large family office hires you as Chief Investment Officer. Your base compensation skyrockets."
            elif y == 8:
                role = "CIO (Family Office)"
                event_desc = f"You successfully hedge against a global market downturn, preserving capital and seizing cheap assets."
            elif y == 9:
                role = "CIO (Family Office)"
                event_desc = f"Vesting performance bonuses payout in equity, creating an immense, independent wealth base."
                is_pivot = True
                pivot_desc = "Bonus Payout"
            else:
                role = "Wealth Strategist / Advisor"
                event_desc = f"You reach complete financial independence, managing your own capital and advising on large-scale startup investments."
                is_pivot = True
                pivot_desc = "Complete FIRE"
        elif key == "B":
            if y == 1:
                role = "Retail Investor"
                event_desc = f"You start your journey to {dec_clean} in {country}, setting up automatic index-fund savings (15% savings rate)."
            elif y == 2:
                role = "Retail Investor"
                event_desc = f"Consistent contributions. You build a solid emergency fund and start researching real estate trends."
            elif y == 3:
                role = "Wealth Accumulator"
                event_desc = f"Your portfolio benefits from compounding. You achieve a stable return rate of 8% annually."
                is_pivot = True
                pivot_desc = "Compounding Milestone"
            elif y == 4:
                role = "Wealth Accumulator"
                event_desc = f"You secure a mortgage for a pre-construction apartment in a high-growth zone in {country}."
            elif y == 5:
                role = "Property Owner"
                event_desc = f"Five-year milestone: You receive your first rental income, creating a secondary passive income stream."
                is_pivot = True
                pivot_desc = "Rental Income Launch"
            elif y == 6:
                role = "Property Owner"
                event_desc = f"You rebalance your portfolio, shifting gains to lower-risk dividend-paying stocks."
            elif y == 7:
                role = "Senior Wealth Planner"
                event_desc = f"Your net worth compounds. You take advantage of tax-advantaged accounts in {country} to maximize yield."
            elif y == 8:
                role = "Senior Wealth Planner"
                event_desc = f"Steady progression. You successfully pay off 40% of your real estate debt ahead of schedule."
            elif y == 9:
                role = "Senior Wealth Planner"
                event_desc = f"Your passive income now covers 50% of your monthly expenses, providing substantial peace of mind."
            else:
                role = "Financial Independent"
                event_desc = f"10 years of disciplined investing yields a comfortable net worth, giving you complete career security."
                is_pivot = True
                pivot_desc = "Financial Freedom"
        elif key == "C":
            if y == 1:
                role = "Leveraged Trader"
                event_desc = f"You start {dec_clean} in {country}, allocating 60% of your capital to highly leveraged crypto and tech stocks."
                is_pivot = True
                pivot_desc = "Leveraged Launch"
            elif y == 2:
                role = "Leveraged Trader"
                event_desc = f"Huge gains. Your aggressive bets pay off as the market surges, but volatility keeps your stress levels peak."
            elif y == 3:
                role = "Recovery Analyst"
                event_desc = f"Disaster: A sudden market crash wipes out 60% of your portfolio. You are forced to deleverage and re-evaluate."
                is_pivot = True
                pivot_desc = "Market Crash"
            elif y == 4:
                role = "Alternative Asset Lead"
                event_desc = f"You focus on recovering, launching a niche newsletter on alternative assets to generate cash flow."
            elif y == 5:
                role = "Private Investor"
                event_desc = f"You make a private equity bet on a distressed local startup, exchanging advisory services for equity."
                is_pivot = True
                pivot_desc = "Advisory Equity Deal"
            elif y == 6:
                role = "Private Investor"
                event_desc = f"The distressed startup is acquired! Your equity bet yields a 10x return, recovering all past losses."
            elif y == 7:
                role = "Risk Arbitrageur"
                event_desc = f"You engage in complex option strategies, achieving high cash yields but exposing yourself to tail risk."
            elif y == 8:
                role = "Risk Arbitrageur"
                event_desc = f"You cash out of your most volatile options, buying physical gold and treasury bonds to lock in gains."
                is_pivot = True
                pivot_desc = "Portfolio Hedging"
            elif y == 9:
                role = "Wealth Strategist"
                event_desc = f"High-yielding private debt investments provide steady cash flow, though liquidity remains tight."
            else:
                role = "Capital Allocator"
                event_desc = f"After a decade of high-stakes trading, you secure a massive but volatile capital pool, carrying high stress."
        elif key == "D":
            if y == 1:
                role = "Tech Speculator"
                event_desc = f"You invest in traditional equity related to {dec_clean} in {country}."
            elif y == 2:
                role = "Tech Speculator"
                event_desc = f"A random regulatory change in {country} makes a minor sector in which you hold assets explode."
                is_pivot = True
                pivot_desc = "Regulatory Boom"
            elif y == 3:
                role = "Venture Scout"
                event_desc = f"You pivot your portfolio entirely, investing in tokenized real estate and early-stage creator syndicates."
                is_pivot = True
                pivot_desc = "Alternative Pivot"
            elif y == 4:
                role = "Venture Scout"
                event_desc = f"You relocate to a low-tax crypto hub, networking with international micro-investors."
            elif y == 5:
                role = "Syndicate Lead"
                event_desc = f"You co-found an investment syndicate, pooling funds from 50+ remote creators to buy land."
            elif y == 6:
                role = "Syndicate Lead"
                event_desc = f"Your land project gets licensed for eco-tourism, yielding unexpected annual cash flows."
            elif y == 7:
                role = "Alternative Asset CIO"
                event_desc = f"You sell a portion of the syndicate assets to a hotel developer, securing a large capital gain."
                is_pivot = True
                pivot_desc = "Asset Sale"
            elif y == 8:
                role = "Alternative Asset CIO"
                event_desc = f"You structure a royalty-based investment model, earning direct dividends from tech products."
            elif y == 9:
                role = "Alternative Asset CIO"
                event_desc = f"You write an educational course on alternative wealth building, which goes viral in {country}."
            else:
                role = "Asset Navigator"
                event_desc = f"Your wildcard investments compound into a highly diversified portfolio of global cash-flowing assets."
                is_pivot = True
                pivot_desc = "Global Portfolio"

    # Handle Education / Personal fallback
    else: # education or personal
        if key == "A":
            if y == 1:
                role = "Pivoting Scholar" if mode == "education" else "Community Advocate"
                event_desc = f"You begin your decision to {dec_clean} in {country}. You secure placement in a top-tier lab or local network."
                is_pivot = True
                pivot_desc = "Started Pathway"
            elif y == 2:
                role = "Researcher" if mode == "education" else "Coordinator"
                event_desc = f"Mastering {skill0}, you lead a key project or local initiative. Your work is recognized and published."
            elif y == 3:
                role = "Senior Scholar" if mode == "education" else "Manager"
                event_desc = f"You receive a prestigious fellowship or local promotion, securing funding and a major salary increase."
                is_pivot = True
                pivot_desc = "Fellowship Award"
            elif y == 4:
                role = "Senior Scholar" if mode == "education" else "Manager"
                event_desc = f"You collaborate on an international program, expanding your professional reach beyond {country}."
            elif y == 5:
                role = "Principal Lead"
                event_desc = f"Halfway milestone: You take over leadership of your group or research center, managing team budgets."
                is_pivot = True
                pivot_desc = "Group Director"
            elif y == 6:
                role = "Principal Lead"
                event_desc = f"You are invited to present your findings at a major international symposium, establishing expertise."
            elif y == 7:
                role = "Department Director"
                event_desc = f"A major institution in {country} appoints you as Director. You shape the future curriculum or goals."
                is_pivot = True
                pivot_desc = "Academic Board"
            elif y == 8:
                role = "Department Director"
                event_desc = f"You launch a spin-off incubator or community center, successfully commercializing research."
            elif y == 9:
                role = "Department Director"
                event_desc = f"Vesting grants or community endorsements solidify your funding, allowing long-term tenure."
            else:
                role = "Executive Director / Dean"
                event_desc = f"You achieve the peak: leading a major educational or community division, satisfying your goal: {goals}."
                is_pivot = True
                pivot_desc = "Dean / Exec Appointment"
        elif key == "B":
            if y == 1:
                role = "Candidate" if mode == "education" else "Member"
                event_desc = f"You start step-by-step implementation of {dec_clean} in {country}, enrolling in local training."
            elif y == 2:
                role = "Candidate" if mode == "education" else "Member"
                event_desc = f"You establish stable study or work routines, successfully integrating into the community."
            elif y == 3:
                role = "Specialist"
                event_desc = f"You secure your core credentials or stable job placement. Your workload remains very manageable."
                is_pivot = True
                pivot_desc = "Earned Credential"
            elif y == 4:
                role = "Specialist"
                event_desc = f"Standard progression. You manage projects with predictable hours, enjoying great work-life balance."
            elif y == 5:
                role = "Senior Specialist"
                event_desc = f"Five-year milestone: You establish home routines and buy a local property in {country}."
            elif y == 6:
                role = "Senior Specialist"
                event_desc = f"You take on company-sponsored training to update your technical toolkit, learning {skill1}."
            elif y == 7:
                role = "Lead Specialist"
                event_desc = f"You receive a mid-level promotion, raising your responsibilities and compensation."
                is_pivot = True
                pivot_desc = "Lead Promotion"
            elif y == 8:
                role = "Lead Specialist"
                event_desc = f"You successfully manage local team transitions, maintaining high respect and low stress."
            elif y == 9:
                role = "Lead Specialist"
                event_desc = f"You compound savings and enjoy stable, low-stress routines with family and friends."
            else:
                role = "Principal Specialist"
                event_desc = f"10 years of stable progress. You enjoy a highly comfortable plateau with solid security and ample leisure."
                is_pivot = True
                pivot_desc = "Stable Career"
        elif key == "C":
            if y == 1:
                role = "Intense Scholar" if mode == "education" else "Nomadic Advocate"
                event_desc = f"You dive into {dec_clean} in {country} at a high-intensity startup or rigorous program."
                is_pivot = True
                pivot_desc = "High-Intensity Start"
            elif y == 2:
                role = "Intense Scholar" if mode == "education" else "Nomadic Advocate"
                event_desc = f"Extreme pressure (80+ hours/week). You acquire skills at breakneck speed but face severe mental exhaustion."
            elif y == 3:
                role = "Sabbatical"
                event_desc = f"Setback: Severe burnout or funding cuts force you to take a brief sabbatical to recover and re-orient."
                is_pivot = True
                pivot_desc = "Burnout Break"
            elif y == 4:
                role = "Special Project Lead"
                event_desc = f"Rebounding, you negotiate a high-stakes research or community contract at a new institution."
            elif y == 5:
                role = "Project Director"
                event_desc = f"Success! The project receives a major grant, validating your alternative approach."
                is_pivot = True
                pivot_desc = "Major Grant Award"
            elif y == 6:
                role = "Project Director"
                event_desc = f"Heavy workload scaling operations. You manage high-stakes donor relationships under tight deadlines."
            elif y == 7:
                role = "Project Director"
                event_desc = f"Internal conflicts and regulatory shifts create high stress, forcing key negotiations."
            elif y == 8:
                role = "Project Director"
                event_desc = f"You secure commercial licensing for your project's technology, yielding a large cash payoff."
                is_pivot = True
                pivot_desc = "Technology Licensing"
            elif y == 9:
                role = "Consultant"
                event_desc = f"You transition to independent consulting, charging high rates to international clients."
            else:
                role = "Managing Director"
                event_desc = f"You achieve a successful endpoint but suffer from chronic fatigue, prompting a shift to passive income."
                is_pivot = True
                pivot_desc = "Chronic Fatigue"
        elif key == "D":
            if y == 1:
                role = "Specialist"
                event_desc = f"You set out on the path of {dec_clean} in {country}, starting in a traditional capacity."
            elif y == 2:
                role = "Specialist"
                event_desc = f"A chance encounter at a local meetup introduces you to a new application in {skill1}."
                is_pivot = True
                pivot_desc = "Chance Encounter"
            elif y == 3:
                role = "Hybrid Specialist"
                event_desc = f"You make a radical pivot, applying your skills to a completely different sector like EdTech or Web3."
                is_pivot = True
                pivot_desc = "Alternative Pivot"
            elif y == 4:
                role = "Hybrid Specialist"
                event_desc = f"Developing a niche solution in this new sector, you gain traction and attention from unconventional players."
            elif y == 5:
                role = "R&D Lead"
                event_desc = f"You receive a unique research grant or fellowship, allowing you to develop a hybrid application of {skill0}."
            elif y == 6:
                role = "Nomadic Consultant"
                event_desc = f"You relocate to a digital nomad hub (e.g. Barcelona or Lisbon), adapting to a highly flexible remote working model."
                is_pivot = True
                pivot_desc = "Digital Nomad Shift"
            elif y == 7:
                role = "Nomadic Consultant"
                event_desc = f"A random viral post about your project brings a massive inflow of contract offers from international clients."
            elif y == 8:
                role = "Innovation Partner"
                event_desc = f"You partner with an international brand, co-developing a patented tool or methodology based on your design background."
                is_pivot = True
                pivot_desc = "Patented Tool Deal"
            elif y == 9:
                role = "Guest Lecturer"
                event_desc = f"You are invited to guest-lecture at a prominent university, sharing your wildcard journey and insights."
            else:
                role = "Chief Innovation Officer"
                event_desc = f"You find yourself in a highly fulfilling, creative leadership role you never could have planned at the start."
                is_pivot = True
                pivot_desc = "Unplanned Success"

    # Adjust details for years > 10 dynamically so it doesn't break for 20 years
    if y > 10:
        role = "Principal Advisor" if key == "A" else ("Senior Consultant" if key == "B" else "Veteran Investor" if key == "C" else "Serial Explorer")
        event_desc = f"Year {y}: You expand your influence as a {role} in {country}. You manage mature assets and advise new entrants."
        is_pivot = (y in [12, 15, 18])
        if is_pivot:
            pivot_desc = "Expanded Operations"

    return role, event_desc, is_pivot, pivot_desc


def generate_mock_timeline(
    decision: str,
    age: int,
    country: str,
    occupation: str,
    skills: str,
    goals: str,
    risk_tolerance: str,
    time_horizon_str: str,
    simulation_mode: str = "career"
) -> Dict[str, Any]:
    try:
        years = int(time_horizon_str)
    except ValueError:
        years = 10

    # Ensure clean dec text
    dec_clean = decision.strip()
    if dec_clean.lower().startswith("what if i "):
        dec_clean = dec_clean[10:]
    elif dec_clean.lower().startswith("what if "):
        dec_clean = dec_clean[8:]
    if dec_clean.endswith("."):
        dec_clean = dec_clean[:-1]
    if dec_clean.endswith("?"):
        dec_clean = dec_clean[:-1]
    dec_clean = dec_clean.strip()

    skills_list = [s.strip() for s in skills.split(",") if s.strip()]
    if not skills_list:
        skills_list = ["Design Engineering", "Problem Solving", "Adaptability"]
    elif len(skills_list) < 2:
        skills_list.append("Systems Architecture")

    # Calculate simulated starting salary based on age/country
    base_salaries = {"united states": 75000, "india": 15000, "germany": 55000, "united kingdom": 50000, "canada": 60000}
    country_lower = country.lower()
    start_salary = base_salaries.get(country_lower, 45000)
    if age > 30:
        start_salary *= 1.4
    if age > 40:
        start_salary *= 1.7

    # Multipliers & parameters for each scenario
    scenarios = {
        "A": { # Optimistic
            "inc_mult": 1.08,
            "save_rate": 0.35,
            "hap_start": 80,
            "hap_drift": 2,
            "title": f"Optimistic Scenario ({simulation_mode.capitalize()} Success)",
            "career_desc": f"You pivot with high motivation, rapidly mastering {skills_list[0]} and establishing yourself as a leading expert in your domain.",
            "lifestyle_desc": "Balanced and active lifestyle, with access to premium leisure and healthy habits.",
            "health_desc": "High mental and physical stamina, fueled by career satisfaction and personal growth.",
            "relationship_desc": "A supportive circle of peers and deep connections with family who share in your success.",
            "risks": [
                "Over-working leads to mild physical fatigue in mid-years.",
                "High expectations create periodic imposter syndrome.",
                "Hyper-specialization makes you dependent on this specific market sector."
            ],
            "opportunities": [
                "Early equity options vest, providing a solid capital base.",
                "Invited to speak at major industry conferences.",
                "Mentoring junior peers, expanding your professional influence."
            ]
        },
        "B": { # Balanced
            "inc_mult": 1.05,
            "save_rate": 0.20,
            "hap_start": 72,
            "hap_drift": 1,
            "title": "Balanced Scenario (Steady & Stable)",
            "career_desc": f"You pursue the decision step-by-step. It yields solid, predictable career steps in {country}.",
            "lifestyle_desc": "Comfortable suburban lifestyle with standard leisure activities and strong work-life boundaries.",
            "health_desc": "Stable wellbeing, minor stress related to corporate politics but generally healthy.",
            "relationship_desc": "A solid, stable network of close friends and reliable family relations.",
            "risks": [
                "Career stagnation if you do not actively seek promotions.",
                "Inflation outpaces salary increases in the later years.",
                "Skills mismatch as technology evolves faster than your current job demands."
            ],
            "opportunities": [
                "Company sponsored training programs to learn new skills.",
                "Stable pension or retirement compounding over time.",
                "Opportunities to shift laterally to different departments."
            ]
        },
        "C": { # High Risk
            "inc_mult": 1.10,
            "save_rate": 0.40,
            "hap_start": 65,
            "hap_drift": -1, # Volatile drops happiness slightly on average
            "title": "High Risk Scenario (High Stakes)",
            "career_desc": "You dive into the deep end, taking massive financial and professional bets. High stress, massive peaks, and volatile valleys.",
            "lifestyle_desc": "Fast-paced, chaotic lifestyle, frequently relocating or working round-the-clock.",
            "health_desc": "Volatile. Vulnerable to severe burnout, irregular sleep patterns, and anxiety.",
            "relationship_desc": "High strain on romantic and family ties due to long working hours and emotional distance.",
            "risks": [
                "Cash flow crunch in the early years threatens bankruptcy.",
                "Severe burnout at Year 3 requiring a brief sabbatical.",
                "Co-founder conflict or market crash disrupts the project."
            ],
            "opportunities": [
                "Acquiring high-leverage negotiation and venture financing skills.",
                "Potential for 10x return on initial capital if market conditions align.",
                "Rapidly expanding a network of high-net-worth investors."
            ]
        },
        "D": { # Unexpected Opportunity
            "inc_mult": 1.05,
            "save_rate": 0.25,
            "hap_start": 75,
            "hap_drift": 2,
            "title": "Unexpected Opportunity (The Wildcard)",
            "career_desc": "A massive unexpected pivot occurs. A chance encounter or random market event leads you to a completely different sector.",
            "lifestyle_desc": "Adventurous and dynamic. Your lifestyle adapts to unexpected travels and intercultural experiences.",
            "health_desc": "Rejuvenated by novelty. High adaptiveness keeps stress low.",
            "relationship_desc": "Meeting a brand new circle of mentors and collaborators across the globe.",
            "risks": [
                "Lack of structure makes long-term planning difficult.",
                "Loss of contact with your old professional network.",
                "Impostor syndrome as you adapt to a field you didn't train for."
            ],
            "opportunities": [
                "Pioneering a brand-new niche before competitors arrive.",
                "Securing a patent or unique licensing deal.",
                "Achieving localized fame or recognition in a novel community."
            ]
        }
    }

    result = {}

    for key, sc in scenarios.items():
        income_prog = []
        nw_prog = []
        yearly_events = []
        
        curr_income = start_salary
        curr_nw = start_salary * 0.5 # starts with some savings
        curr_hap = sc["hap_start"]

        for y in range(1, years + 1):
            # Fetch custom narrative details
            role, event_desc, is_pivot, pivot_desc = get_timeline_event_details(
                key=key,
                mode=simulation_mode,
                y=y,
                decision=decision,
                country=country,
                occupation=occupation,
                skills_list=skills_list,
                goals=goals,
                age=age
            )

            # Apply coordinated financial and happiness anomalies based on path and year
            if key == "A":
                # Year 3: Senior Promotion, Year 7: Director Position, Year 9: Equity Vesting
                if y == 1:
                    pass
                elif y == 3:
                    curr_income *= 1.30
                    curr_hap += 8
                elif y == 7:
                    curr_income *= 1.45
                    curr_hap += 5
                elif y == 9:
                    curr_nw += curr_income * 1.5 # Huge stock vesting bump!
                    curr_hap += 10
                else:
                    curr_income *= sc["inc_mult"]
                    curr_hap += sc["hap_drift"]
                
                # Compound net worth: savings + 7% asset growth
                curr_nw = curr_nw + (curr_income * sc["save_rate"]) + (curr_nw * 0.08)

            elif key == "B":
                # Steady, regular incremental growth
                if y > 1:
                    curr_income *= sc["inc_mult"]
                    curr_hap += sc["hap_drift"]
                curr_nw = curr_nw + (curr_income * sc["save_rate"]) + (curr_nw * 0.06)

            elif key == "C":
                # High stakes: Startup Discount (Y1), Crash (Y3), Series A Payoff (Y5), Exit (Y8)
                if y == 1:
                    curr_income = start_salary * 0.85
                elif y == 3:
                    curr_income *= 0.25 # Sabbatical/setback drop
                    curr_nw *= 0.5
                    curr_hap -= 20
                elif y == 4:
                    curr_income = start_salary * 1.15 # Recovery
                    curr_hap += 10
                elif y == 5:
                    curr_income *= 1.65 # Series A bump
                    curr_nw += 35000
                    curr_hap += 15
                elif y == 8:
                    curr_nw += curr_income * 3.0 # Massive exit buyout cash payout!
                    curr_hap += 15
                else:
                    curr_income *= sc["inc_mult"]
                    curr_hap += sc["hap_drift"]
                
                # Compound net worth
                curr_nw = curr_nw + (curr_income * sc["save_rate"]) + (curr_nw * 0.09)

            elif key == "D":
                # Wildcard: Pivot Drop (Y3), Partnership Jump (Y5), Contract Spike (Y7)
                if y == 3:
                    curr_income *= 0.80 # pivot drop
                    curr_hap -= 5
                elif y == 5:
                    curr_income *= 1.50 # licensing deal bump
                    curr_nw += 20000
                    curr_hap += 12
                elif y == 7:
                    curr_income *= 1.30 # contracts spike
                    curr_hap += 8
                else:
                    curr_income *= sc["inc_mult"]
                    curr_hap += sc["hap_drift"]
                
                # Compound net worth
                curr_nw = curr_nw + (curr_income * sc["save_rate"]) + (curr_nw * 0.07)
            
            curr_hap = max(10, min(100, curr_hap))
            curr_income = max(1000, curr_income)
            curr_nw = max(-50000, curr_nw)

            income_prog.append(round(curr_income, -2))
            nw_prog.append(round(curr_nw, -2))
            
            yearly_events.append({
                "year": y,
                "event": event_desc,
                "career_role": role,
                "happiness_score": int(curr_hap),
                "is_pivot": is_pivot,
                "pivot_desc": pivot_desc
            })

        # Set customized Strategic Recommendation for this specific timeline
        recommendations = {
            "A": f"Maximize your leverage in your decision to {dec_clean}. Take on high-visibility leadership roles early, negotiate equity packages, and capitalize on the growing demand for {skills_list[0]} in {country}.",
            "B": f"Prioritize steady progress and skill building. Compound your corporate savings, seek standard promotions, and leverage employer-sponsored training for {skills_list[0]} to guarantee financial security.",
            "C": f"Maintain a high-liquidity financial cushion of 6-12 months of expenses to offset volatility. Stay resilient through startup iterations, and don't hesitate to take sabbaticals to manage burnout.",
            "D": f"Stay open to unexpected pivots. Your initial choice to {dec_clean} gives you a solid platform, but your ultimate success lies in combining {skills_list[0]} with newly discovered domain trends."
        }

        result[key] = {
            "summary": f"Fleshing out the {sc['title']} for your decision to: '{decision}' in the {simulation_mode} domain. Over the course of {years} years, this path shapes your life.",
            "career": sc["career_desc"],
            "finance": {
                "outlook": f"Your financial trajectory is projected to reach an annual income of ${income_prog[-1]:,} and a net worth of ${nw_prog[-1]:,} in {country}.",
                "income_progression": income_prog,
                "net_worth_progression": nw_prog
            },
            "skills": skills_list + ([f"Advanced {skills_list[0]}", "System Architecture", "Leadership"] if key == "A" else ["Adaptability", "Crisis Management"]),
            "relationships": sc["relationship_desc"],
            "health": sc["health_desc"],
            "risks": sc["risks"],
            "opportunities": sc["opportunities"],
            "yearly_events": yearly_events,
            "confidence": 85 if key == "B" else (90 if key == "A" else (55 if key == "C" else 70)),
            "recommendation": recommendations[key]
        }

    # Global computations
    result["decision_score"] = 88.0 if risk_tolerance == "high" and age < 30 else 74.0
    result["recommended_timeline"] = "A" if risk_tolerance == "low" else "C" if risk_tolerance == "high" else "B"
    result["opportunity_meter"] = 92 if risk_tolerance == "high" else 75
    result["risk_meter"] = 85 if risk_tolerance == "high" else 35
    result["comparison_summary"] = (
        f"Choosing this path at age {age} in {country} presents a high-growth trajectory in the Optimistic scenario, "
        f"but exposes you to instability under the High Risk pathway. The Balanced option offers a safe "
        f"middle-ground, but the Unexpected pivot remains the most fulfilling scenario for your goals: '{goals}'."
    )

    return result

def stream_mock_timeline(
    decision: str,
    age: int,
    country: str,
    occupation: str,
    skills: str,
    goals: str,
    risk_tolerance: str,
    time_horizon_str: str,
    simulation_mode: str = "career"
) -> Generator[str, None, None]:
    """
    Streams the mock data back token-by-token or block-by-block with artificial delays
    to simulate a live LLM streaming experience.
    """
    data = generate_mock_timeline(decision, age, country, occupation, skills, goals, risk_tolerance, time_horizon_str, simulation_mode)
    
    # We will send status updates, then stream the JSON in chunks
    import json
    
    yield "data: " + json.dumps({"type": "status", "status": "analyzing", "message": f"Trend Researcher is analyzing {simulation_mode} indicators..."}) + "\n\n"
    time.sleep(1.0)
    
    yield "data: " + json.dumps({"type": "status", "status": "orchestrating", "message": "Orchestrating career, financial, and psychological analysts..."}) + "\n\n"
    time.sleep(1.2)
    
    yield "data: " + json.dumps({"type": "status", "status": "generating", "message": "Generating simulated timeline paths..."}) + "\n\n"
    time.sleep(0.8)

    # Stream the final data in chunks of JSON string to mimic token streaming
    full_json_str = json.dumps(data)
    chunk_size = 120
    for i in range(0, len(full_json_str), chunk_size):
        chunk = full_json_str[i:i+chunk_size]
        yield "data: " + json.dumps({"type": "timeline_chunk", "chunk": chunk}) + "\n\n"
        time.sleep(0.02) # 20ms delay per chunk

    yield "data: " + json.dumps({"type": "complete", "simulation_id": "mock-simulation-uuid"}) + "\n\n"
