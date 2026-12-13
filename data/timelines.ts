// Calendar dates stay in the publisher's calendar. The primary submission
// cutoff (including its time and offset) comes from conferences.ts.
export type Milestone = [start: string, label: string, end?: string];
type Schedule = {
  events?: Milestone[];
  source?: string;
  review?: [stage: string, timing: string][];
  submission?: string;
};

export const timelines: Partial<Record<string, Schedule>> = {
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
      ["2027-05-21", "Withdrawal and camera-ready deadline · AoE"],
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
      ["2027-04-30", "Camera-ready and author registration · AoE"],
      ["2027-07-19", "Conference", "2027-07-24"],
    ],
  },
  rss: {
    submission: "Extended abstract",
    events: [
      ["2027-04-16", "Invited final papers due"],
      ["2027-07-06", "Conference", "2027-07-11"],
    ],
  },
  siggraph: {
    events: [
      ["2027-01-21", "Submission form and conflicts · 22:00 UTC"],
      ["2027-01-29", "Upload deadline · 22:00 UTC"],
      ["2027-08-08", "Conference", "2027-08-12"],
    ],
  },
  cvpr: {
    events: [
      ["2026-11-10", "Paper registration · AoE"],
      ["2026-11-23", "Supplementary material due"],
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
      ["2027-04-26", "Conference", "2027-04-30"],
    ],
  },
  aistats: {
    events: [
      ["2026-09-29", "Abstract due"],
      ["2027-05-03", "Conference", "2027-05-06"],
    ],
  },
  aaai: {
    events: [
      ["2026-07-21", "Abstract due"],
      ["2027-02-16", "Conference", "2027-02-23"],
    ],
  },
  aamas: {
    events: [
      ["2026-10-01", "Abstract due"],
      ["2027-05-03", "Conference", "2027-05-07"],
    ],
  },
  wsdm: {
    events: [
      ["2026-08-17", "Abstract due"],
      ["2027-02-15", "Conference", "2027-02-19"],
    ],
  },
  facct: {
    events: [
      ["2026-10-27", "Abstract due"],
      ["2027-06-21", "Conference", "2027-06-24"],
    ],
  },
  www: {
    events: [
      ["2026-10-18", "Abstract due"],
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
      ["2027-06-28", "Conference", "2027-07-02"],
    ],
  },
  ijcai: {
    events: [
      ["2027-01-04", "Abstract due"],
      ["2027-08-07", "Conference", "2027-08-13"],
    ],
  },
};
