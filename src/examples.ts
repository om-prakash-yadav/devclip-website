export const examples = {
  error: {
    label: "App error",
    image: "/locked.svg",
    question: "How can I save my edits?",
    crop: [90, 153, 595, 312],
    select: "Select the save error and the file name",
    result: "Keep your changes before you retry the save",
    text: "Unable to save report.xlsx\nThis file is open in another application.\nClose the other copy and try again, or save your changes to a new file.\nSave a copy    Retry",
    answer:
      "**Save a copy first.** Use a new name like report-edits.xlsx and check that it opens with your latest changes.\n\nThe message says another app has the file open. Close the other copy after saving any work there. Compare both versions before replacing the original.",
  },
  chart: {
    label: "Charts",
    image: "/orders.svg",
    question: "Why did orders fall in June?",
    crop: [85, 122, 605, 395],
    select: "Include the legend, both axes and the monthly totals",
    result: "Visits rose 20% while orders fell 20%",
    text: "Store performance · Jan–Jun\nMonth     Jan   Feb   Mar   Apr   May   Jun\nVisits    6k    7k    8k    9k    10k   12k\nOrders    180   210   240   270   300   240",
    answer:
      "**Traffic rose, but fewer visits converted.** May had 300 orders from 10,000 visits (3%). June had 240 from 12,000 (2%).\n\nAt May’s rate, June would have had 360 orders. Check traffic sources and checkout drop-off to investigate the 120-order gap. The chart alone cannot tell you the cause.",
  },
  next: {
    label: "Next steps",
    image: "/setup.svg",
    question: "What should I do next?",
    crop: [96, 145, 583, 334],
    select: "Select the import checklist and validation warning",
    result: "Fix the date mapping before importing 248 rows",
    text: "Import contacts.csv\n248 rows detected\n1  Upload file   Complete\n2  Match columns   1 issue\nStart date   31/05/2026   Expected MM/DD/YYYY\n3  Review and import   Locked\nEdit mapping",
    answer:
      "**Choose Edit mapping.** The value 31/05/2026 is day first, but the importer expects the month first.\n\nSet Start date to DD/MM/YYYY. Check that the preview reads 31 May 2026 and spot-check an ambiguous date like 03/04/2026. When validation passes, review the 248 rows before importing.",
  },
  form: {
    label: "Forms",
    image: "/request.svg",
    question: "What goes in these fields?",
    crop: [95, 125, 590, 392],
    select: "Select the request fields and the project brief",
    result: "Draft the request using only details in the brief",
    text: "Design request\nBrief: 3 homepage banners for the spring sale.\nDue 18 March 2027. Deliver PNG files at 1440 × 600.\nProject title *\nDue date *   DD/MM/YYYY\nDeliverables *\nApprover",
    answer:
      "**Project title**   Spring sale homepage banners\n**Due date**   18/03/2027\n**Deliverables**   Three 1440 × 600 px homepage banners for the spring sale, delivered as PNG files.\n\nThe brief gives no approver. Leave that field blank until you confirm the name. Review the draft before submitting.",
  },
  screen: {
    label: "Code",
    image: "/challenge.svg",
    question: "Solve this in Python",
    crop: [98, 159, 581, 315],
    select: "Drag around the problem to leave the rest out",
    result: "Copy just the code or keep the whole explanation",
    text: "Find the missing number\nAn array contains n distinct integers from 0 to n.\nReturn the one number that is missing.\n[3, 0, 1] → 2",
    answer:
      "The list should contain every number from 0 through 3. You have 0, 1 and 3, so the missing number is **2**. Try subtracting the sum of the list from 0 + 1 + 2 + 3.",
  },
} as const;
export type Example = keyof typeof examples;
export const exampleIds = Object.keys(examples) as Example[];
export function isExample(id: string): id is Example {
  return Object.hasOwn(examples, id);
}
