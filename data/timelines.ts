// Calendar dates stay in the publisher's calendar. The primary submission
// cutoff (including its time and offset) comes from conferences.ts.
export type Milestone = [start: string, label: string, end?: string];
type Schedule = {
  events?: Milestone[];
  source?: string;
  review?: [stage: string, timing: string][];
  submission?: string;
  pending?: string;
};

export const timelines: Partial<Record<string, Schedule>> = {
  uai: {
    events: [
      ["2027-08-16", "Tutorials"],
      ["2027-08-17", "Main conference", "2027-08-19"],
      ["2027-08-20", "Workshops"],
    ],
  },
  acmmm: {
    events: [
      ["2027-11-08", "Conference", "2027-11-12"],
    ],
  },
  icml: {
    source: "https://icml.cc/Conferences/2027/Dates",
    events: [
      ["2026-12-31", "Suggested OpenReview account creation · AoE"],
      ["2027-01-08", "Submissions open"],
      ["2027-01-14", "Abstract due · AoE"],
      ["2027-02-23", "First-stage rejection notices"],
      ["2027-05-03", "Author notification"],
      ["2027-07-31", "Expo"],
      ["2027-08-01", "Tutorials"],
      ["2027-08-02", "Main conference", "2027-08-04"],
      ["2027-08-05", "Workshops", "2027-08-06"],
    ],
  },
  acl: {
    submission: "ARR submission",
    source: "https://2027.aclweb.org/",
    events: [
      ["2027-01-06", "Reviewer registration · AoE"],
      ["2027-02-14", "Author response", "2027-02-18"],
      ["2027-03-09", "Reviews and meta-reviews released"],
      ["2027-03-15", "Commitment due · AoE"],
      ["2027-05-07", "Acceptance notification"],
      ["2027-05-21", "Withdrawal deadline · AoE"],
      ["2027-05-21", "Camera-ready deadline · AoE"],
      ["2027-08-17", "Tutorials"],
      ["2027-08-18", "Workshops", "2027-08-19"],
      ["2027-08-20", "Main conference", "2027-08-22"],
    ],
  },
  kdd: {
    submission: "Cycle 2 · Research paper",
    events: [
      ["2026-07-19", "Cycle 1 · Abstract due"],
      ["2026-07-26", "Cycle 1 · Paper due"],
      ["2026-09-29", "Cycle 1 · Rebuttal", "2026-10-13"],
      ["2026-11-14", "Cycle 1 · Notification"],
      ["2027-01-18", "Cycle 2 · Abstract due · AoE"],
      ["2027-03-22", "Cycle 2 · Rebuttal", "2027-04-04"],
      ["2027-05-03", "Cycle 2 · Notification"],
      ["2027-05-17", "Cycle 2 · Camera-ready due"],
      ["2027-08-01", "Conference", "2027-08-05"],
    ],
  },
  sigir: {
    events: [
      ["2027-01-14", "Abstract due · AoE"],
      ["2027-04-05", "Notification"],
      ["2027-04-30", "Camera-ready submission · AoE"],
      ["2027-04-30", "Author registration · AoE"],
      ["2027-07-19", "Conference", "2027-07-24"],
    ],
  },
  rss: {
    submission: "Extended abstract",
    events: [
      ["2027-02-05", "Stage 1 decision and rebuttal invitations"],
      ["2027-02-12", "Rebuttal due · AoE"],
      ["2027-02-26", "Stage 2 decision and extension invitations"],
      ["2027-04-16", "Invited final papers due"],
      ["2027-04-19", "Supplementary material due · AoE"],
      ["2027-04-30", "Acceptance notification"],
      ["2027-05-14", "Camera-ready due · AoE"],
      ["2027-07-06", "Conference", "2027-07-11"],
    ],
  },
  siggraph: {
    events: [
      ["2027-01-21", "Submission form and author list · 22:00 UTC"],
      ["2027-01-29", "Uploads, conflicts, expertise and review commitment · 22:00 UTC"],
      ["2027-08-08", "Conference", "2027-08-12"],
    ],
  },
  cvpr: {
    events: [
      ["2026-11-10", "Paper registration · AoE"],
      ["2026-11-23", "Supplementary material due"],
      ["2027-01-25", "Reviews released"],
      ["2027-01-25", "Rebuttal · AoE", "2027-02-01"],
      ["2027-02-25", "Final decisions"],
      ["2027-06-20", "Workshops and tutorials", "2027-06-21"],
      ["2027-06-22", "Main conference", "2027-06-25"],
    ],
  },
  jmlr: {
    source: "https://jmlr.org/faq.html",
    review: [
      ["Action editor assigned", "Expected within one month of submission"],
      ["Decision", "About three months on average from submission"],
    ],
  },
  ijcv: {
    source: "https://link.springer.com/journal/11263",
    review: [
      ["First decision · all manuscripts", "37 days median, including desk decisions"],
      ["Typical first decision", "About 96 days according to the editors"],
    ],
  },
  ijrr: {
    source: "https://journals.sagepub.com/author-instructions/ijr",
    review: [
      ["First decision", "Expected by day 97 from submission"],
      ["If accepted", "Final manuscript within two weeks"],
      ["If conditionally accepted", "Minor revision within two weeks"],
      ["If invited to revise and resubmit", "Revision within one month"],
    ],
  },
  tro: {
    source: "https://www.ieee-ras.org/publications/t-ro/information-for-associate-editors/",
    review: [
      ["Editorial screening", "About two weeks"],
      ["Reviewer recruitment", "About two more weeks"],
      ["External review", "About five weeks"],
      ["Full review decision", "Target of three months from submission"],
    ],
  },
  iclr: {
    events: [
      ["2026-09-18", "Abstract due"],
      ["2026-11-05", "Reviews released"],
      ["2026-11-05", "Author–reviewer discussion", "2026-11-18"],
      ["2026-11-19", "Reviewer–area chair discussion", "2026-12-16"],
      ["2026-12-16", "Final decisions"],
      ["2027-04-26", "Conference", "2027-04-30"],
    ],
  },
  aistats: {
    pending: "Camera-ready deadline",
    submission: "Paper and supplementary material",
    events: [
      ["2026-09-29", "Abstract due"],
      ["2026-10-15", "Review period", "2026-11-05"],
      ["2026-10-30", "Workshop proposals due · AoE"],
      ["2026-11-16", "Reviews released and rebuttal opens"],
      ["2026-11-23", "Author–reviewer discussion", "2026-12-03"],
      ["2027-01-20", "Decisions released"],
      ["2027-05-03", "Conference", "2027-05-06"],
    ],
  },
  aaai: {
    events: [
      ["2026-06-17", "Author registration opens"],
      ["2026-06-30", "Paper submissions open"],
      ["2026-07-21", "Abstract due"],
      ["2026-07-31", "Supplementary material and code due · AoE"],
      ["2026-09-24", "Phase 1 rejection notices"],
      ["2026-10-24", "Author feedback", "2026-10-31"],
      ["2026-11-30", "Main track decisions"],
      ["2027-02-16", "Conference", "2027-02-23"],
    ],
  },
  aamas: {
    events: [
      ["2026-09-17", "OpenReview author registration"],
      ["2026-10-01", "Abstract due"],
      ["2026-11-20", "Rebuttal", "2026-11-24"],
      ["2026-12-21", "Author notification"],
      ["2027-01-25", "Camera-ready due"],
      ["2027-05-03", "Conference", "2027-05-07"],
    ],
  },
  wsdm: {
    pending: "Camera-ready deadline",
    events: [
      ["2026-08-17", "Abstract due"],
      ["2026-11-02", "Author notification"],
      ["2027-02-15", "Conference", "2027-02-19"],
    ],
  },
  facct: {
    pending: "Camera-ready deadline",
    events: [
      ["2026-10-27", "Abstract due"],
      ["2026-12-22", "Reviews and first-round decisions"],
      ["2027-01-28", "Revision and rebuttal due"],
      ["2027-03-23", "Final decisions"],
      ["2027-06-21", "Conference", "2027-06-24"],
    ],
  },
  www: {
    submission: "Long paper",
    events: [
      ["2026-10-18", "Long paper abstract due · AoE"],
      ["2026-11-09", "Short paper abstract due · AoE"],
      ["2026-11-16", "Short paper due · AoE"],
      ["2026-12-15", "Long paper results released"],
      ["2026-12-15", "Long paper rebuttal", "2026-12-20"],
      ["2027-01-04", "Long and short paper decisions"],
      ["2027-01-31", "Final versions due · AoE"],
      ["2027-05-10", "Conference", "2027-05-14"],
    ],
  },
  iccv: {
    events: [
      ["2027-10-02", "Conference", "2027-10-08"],
    ],
  },
  colt: {
    events: [
      ["2027-03-29", "Expected rebuttal window", "2027-04-02"],
      ["2027-05-03", "Author notification by this date"],
      ["2027-06-28", "Conference", "2027-07-02"],
    ],
  },
  ijcai: {
    submission: "Main track · Full paper including appendix",
    events: [
      ["2027-01-04", "Abstract due · 23:59 AoE"],
      ["2027-01-11", "Author information due · 23:59 AoE"],
      ["2027-01-18", "Non-primary paper payment due · 23:59 AoE"],
      ["2027-02-25", "Summary rejection notices"],
      ["2027-03-30", "Author response · ends 23:59 AoE", "2027-04-02"],
      ["2027-04-21", "Paper decision"],
      ["2027-05-07", "Camera-ready due · 23:59 AoE"],
      ["2027-08-07", "Kyoto conference", "2027-08-13"],
      ["2027-08-15", "Hengqin satellite event", "2027-08-17"],
    ],
  },
};
