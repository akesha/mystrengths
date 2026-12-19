import { ColdEmailCrowdHero, type Reach } from "@/components/ui/cold-email-crowd-hero";

/* Kept outside the component on purpose: a new array on every render would be a
   new object identity, and anything comparing it by reference would see a change
   that is not really a change. Edit these four freely, or add a fifth. */
const SIGNALS: Reach[] = [
  {
    tag: "Strategic",
    tc: "route",
    signal: "Strategic ranked #1 of 34",
    lab: "Coach · Opening",
    line: "You see three moves ahead and skip the first",
    rtag: "Insight",
    rc: "route",
    reply: "That is exactly what my manager flagged.",
  },
  {
    tag: "Responsibility",
    tc: "caution",
    signal: "Responsibility high, Deliberative low",
    lab: "Coach · Why now",
    line: "Saying yes faster than you can deliver",
    rtag: "Question",
    rc: "plain",
    reply: "How do I push back without feeling guilty?",
  },
  {
    tag: "Competition",
    tc: "caution",
    signal: "Competition #2, Harmony #31",
    lab: "Coach · Opening",
    line: "Your scoreboard is not everyone's scoreboard",
    rtag: "Agreed",
    rc: "caution",
    reply: "My team has mentioned that, actually.",
  },
  {
    tag: "Team read",
    tc: "plain",
    signal: "5 of 8 leads share Executing themes",
    lab: "Coach · Team read",
    line: "Lots of doing, not much deciding",
    rtag: "Booking",
    rc: "route",
    reply: "Can we run a team session in January?",
  },
];

export default function Page() {
  return <ColdEmailCrowdHero brand="Strengths Coaching" data={SIGNALS} />;
}
