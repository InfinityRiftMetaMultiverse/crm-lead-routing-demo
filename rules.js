// Every new lead gets an owner
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "Every new lead gets an owner",
  technology: "Power Automate",
  steps: [
    "Lead arrives",
    "Clean the details",
    "Check for a match",
    "Check consent",
    "Pick a rep",
    "Set follow-up",
  ],
  setting: {
    label: "Most open leads one rep can carry",
    min: 10,
    max: 40,
    step: 5,
    value: 20,
    unit: " leads",
  },
};

const samples = [
  { id: "K-181", in: "North area, wants a quote", g: "North", e: "a" },
  { id: "K-182", in: "South area, wants a demo", g: "South", e: "b" },
  { id: "K-183", in: "Same person as K-181, different form", g: "North", e: "a" },
  { id: "K-184", in: "Asked last month not to be contacted", stop: 1 },
  { id: "K-185", in: "Area left blank", e: "d" },
];

const decide = (r, k, s) => {
  if (r.stop) return stop("No follow-up created", "The do-not-contact list is checked first");
  if (s[r.e]) return done("Added to the existing record", "Same person, so one rep keeps the lead");
  s[r.e] = 1;
  const t = [
    ["Rep A", "North", 12],
    ["Rep B", "North", 19],
    ["Rep C", "South", 25],
  ]
    .filter((x) => x[1] == r.g)
    .sort((a, b) => a[2] - b[2])[0];
  if (!t) return review("Sales manager asked to pick", "No area, so no guess");
  return t[2] < k
    ? done(t[0] + " assigned, call task set", t[2] + " open leads, room for more")
    : review(
        "Manager alerted, " + t[0] + " is full",
        t[2] + " open leads is at or over the limit of " + k,
      );
};

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };
