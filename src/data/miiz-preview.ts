type Bounds = [left: number, top: number, width: number, height: number];

export type MiizPreviewAction = { label: string; target: string; bounds: Bounds; returnToSource?: boolean };

// Coordinates follow the 402 × 874 exported phone screens.
const hit = (label: string, target: string, bounds: Bounds): MiizPreviewAction => ({ label, target, bounds });
const back = (target: string, label = 'Back') => hit(label, target, [15, 61, 46, 48]);
const dismiss = (target: string, label = 'Close', bounds?: Bounds) => ({
  ...(bounds ? hit(label, target, bounds) : back(target, label)),
  returnToSource: true,
});
const addStore = hit('Add store', 'new-store', [338, 119, 52, 55]);
const compare = (target = 'compare-reference') => hit('Compare reference', target, [341, 524, 52, 56]);
const shutter = (label: string, target: string) => hit(label, target, [165, 771, 72, 82]);
const checkmark = (label: string, target: string) => hit(label, target, [338, 61, 52, 49]);
const feedbackTools = [
  hit('Add a comment', 'vm-comment', [144, 785, 59, 59]),
  hit('Add markup', 'vm-markup', [203, 785, 56, 59]),
];
const aiSuggestion = [
  hit('Read AI suggestion', 'ai-comments', [139, 199, 136, 34]),
  hit('Read AI suggestion on the photo', 'ai-comments', [81, 453, 58, 60]),
];

export const miizPreviewActions: Record<string, MiizPreviewAction[]> = {
  'vm-empty': [addStore],
  'new-store': [
    dismiss('vm-empty'),
    hit('Save & Scan Room', 'room-scan', [22, 785, 357, 64]),
  ],
  'room-scan': [
    back('scan-required'),
    hit('Save room scan', 'no-reference', [308, 60, 83, 52]),
  ],
  'scan-required': [addStore, hit('Scan Room', 'room-scan', [265, 344, 110, 52])],
  'no-reference': [
    addStore,
    hit('Open Seminyak Store', 'reference-empty', [16, 222, 370, 119]),
    hit('Add Photos', 'reference-camera', [254, 344, 119, 42]),
  ],
  'reference-empty': [
    back('no-reference'),
    hit('Add Photos', 'reference-camera', [338, 60, 53, 50]),
  ],
  'reference-camera': [dismiss('reference-empty', 'Back'), shutter('Capture reference photos', 'reference-batch')],
  'reference-batch': [
    back('reference-empty'),
    hit('Save reference photos', 'references-saved', [294, 60, 95, 51]),
    hit('Preview captured reference', 'reference-preview', [49, 750, 62, 83]),
  ],
  'reference-preview': [
    back('reference-batch', 'Close photo preview'),
    hit('Retake', 'reference-camera', [16, 785, 185, 55]),
    hit('Take More', 'reference-batch', [202, 785, 186, 55]),
  ],
  'references-saved': [
    back('vm-waiting', 'Back to Stores'),
    hit('Add more reference photos', 'reference-camera', [338, 60, 53, 50]),
    hit('View Front Display Left reference', 'compare-reference', [16, 149, 370, 111]),
  ],
  'vm-waiting': [addStore, hit('Open Seminyak Store', 'references-saved', [16, 222, 370, 132])],

  'rs-stores': [
    hit('Open Seminyak Store', 'rs-photos', [16, 190, 370, 112]),
    hit('Take Photos', 'capture', [251, 309, 125, 45]),
  ],
  'rs-photos': [
    back('rs-stores'),
    hit('Take Photos', 'capture', [30, 173, 132, 49]),
    hit('View Front Display Left reference', 'reference-detail', [16, 272, 370, 121]),
  ],
  'reference-detail': [dismiss('rs-photos', 'Back'), hit('Take Photos', 'capture', [22, 787, 357, 52])],
  capture: [
    back('rs-photos'),
    shutter('Capture display photos', 'capture-ready'),
    hit('Finish', 'photos-ready', [296, 59, 92, 52]),
  ],
  'capture-ready': [
    back('rs-photos'),
    hit('Finish', 'photos-ready', [296, 59, 92, 52]),
    hit('Preview captured photo', 'capture-preview', [3, 716, 59, 52]),
  ],
  'capture-preview': [
    back('capture-ready', 'Close photo preview'),
    compare('reference-detail'),
    hit('Retake', 'capture', [20, 787, 179, 52]),
    hit('Take Next Photo', 'capture', [204, 787, 179, 52]),
  ],
  'photos-ready': [
    back('rs-stores'),
    hit('Submit 9 Photos', 'photos-submitted', [30, 191, 168, 50]),
    hit('Open Front Display Left', 'captured-detail', [16, 293, 370, 115]),
  ],
  'captured-detail': [
    back('photos-ready'),
    hit('Add a comment', 'rs-comment', [144, 785, 59, 59]),
    hit('Add markup', 'rs-markup', [203, 785, 56, 59]),
  ],
  'rs-comment': [back('captured-detail', 'Cancel comment'), checkmark('Save comment', 'captured-detail')],
  'rs-markup': [back('captured-detail', 'Cancel markup'), checkmark('Save markup', 'captured-detail')],
  'photos-submitted': [
    hit('Open Front Display Left and its AI suggestion', 'rs-ai-comments', [16, 281, 370, 119]),
  ],
  'rs-ai-comments': [back('photos-submitted', 'Close AI suggestion'), checkmark('Done', 'photos-submitted')],

  'vm-review-stores': [
    hit('Open Seminyak Store', 'vm-review-list', [16, 221, 370, 118]),
    hit('Review All', 'review-photo', [264, 343, 111, 45]),
  ],
  'vm-review-list': [
    back('vm-review-stores'),
    hit('Review All', 'review-photo', [30, 202, 121, 48]),
    hit('Open Front Display Left', 'review-photo', [16, 303, 370, 108]),
  ],
  'review-photo': [
    back('vm-review-list'),
    compare(),
    hit('Review the next photo', 'review-right', [212, 716, 62, 56]),
    hit('Give Feedback', 'feedback', [22, 787, 177, 51]),
  ],
  feedback: [back('review-photo'), hit('Done', 'review-photo', [299, 60, 88, 52]), ...aiSuggestion, ...feedbackTools],
  'vm-markup': [
    dismiss('feedback', 'Cancel markup'),
    hit('Mark the photo', 'markup-draft', [12, 288, 326, 294]),
    checkmark('Save markup', 'markup-saved'),
  ],
  'markup-draft': [
    back('feedback', 'Cancel markup'),
    hit('Undo markup', 'vm-markup', [144, 62, 58, 48]),
    checkmark('Save markup', 'markup-saved'),
  ],
  'markup-saved': [back('feedback'), ...aiSuggestion, ...feedbackTools],
  'ai-comments': [
    dismiss('feedback', 'Close AI suggestion'),
    dismiss('feedback', 'Done', [338, 61, 52, 49]),
  ],
  'vm-comment': [
    dismiss('markup-saved', 'Cancel comment'),
    checkmark('Save comment', 'feedback-edited'),
  ],
  'feedback-edited': [back('markup-saved'), hit('Done', 'feedback-saved', [299, 60, 88, 52])],
  'feedback-saved': [
    back('review-ready', 'Return to the review summary'),
    hit('Review the next photo', 'review-right', [212, 716, 62, 56]),
    hit('Edit Feedback', 'feedback-edited', [22, 787, 177, 51]),
  ],
  'compare-reference': [
    dismiss('review-photo', 'Back to maintenance photo'),
    dismiss('review-photo', 'Show maintenance photo', [341, 524, 52, 56]),
  ],
  'review-right': [
    back('review-ready', 'Return to the review summary'),
    hit('Review Front Display Left', 'review-photo', [0, 716, 62, 56]),
    hit('Approve', 'approval-draft', [204, 787, 177, 51]),
  ],
  'approval-draft': [
    back('review-ready', 'Return to the review summary'),
    hit('Undo Approval', 'review-right', [204, 787, 177, 51]),
  ],
  'review-ready': [
    back('feedback-saved'),
    hit('Submit 9 Reviews', 'review-sent', [30, 207, 182, 50]),
    hit('View feedback for Front Display Left', 'feedback-saved', [16, 314, 370, 113]),
  ],
  'review-sent': [back('vm-awaiting-updates', 'Back to Stores')],
  'vm-awaiting-updates': [addStore, hit('Open Seminyak Store', 'review-sent', [16, 222, 370, 119])],

  'rs-change-stores': [
    hit('Open Seminyak Store', 'rs-changes', [16, 190, 370, 112]),
    hit('View Comments', 'change-detail', [235, 309, 139, 45]),
  ],
  'rs-changes': [
    back('rs-change-stores'),
    hit('View Comments', 'change-detail', [29, 201, 168, 50]),
    hit('Open Front Display Left', 'change-detail', [16, 309, 370, 105]),
  ],
  'change-detail': [
    back('rs-changes'),
    hit('Read Miranda’s comment', 'staff-comment', [204, 430, 108, 116]),
    hit('Take Photos', 'retake-camera', [22, 786, 357, 52]),
  ],
  'staff-comment': [back('change-detail', 'Close comment')],
  'retake-camera': [
    back('change-detail'),
    shutter('Capture updated photos', 'retake-captured'),
    hit('Finish', 'retakes-ready', [296, 59, 92, 52]),
  ],
  'retake-captured': [
    back('change-detail'),
    hit('Finish', 'retakes-ready', [296, 59, 92, 52]),
    hit('Preview updated photo', 'retake-preview', [3, 716, 59, 52]),
  ],
  'retake-preview': [
    back('retake-captured', 'Close photo preview'),
    hit('Retake', 'retake-camera', [20, 787, 179, 52]),
    hit('Next', 'retake-camera', [204, 787, 179, 52]),
  ],
  'retakes-ready': [
    back('rs-changes'),
    hit('Submit 3 Photos', 'retakes-submitted', [30, 202, 168, 49]),
    hit('Open updated Front Display Left', 'retake-detail', [16, 306, 370, 114]),
  ],
  'retakes-submitted': [
    back('rs-change-stores', 'Back to Stores'),
    hit('Open updated Front Display Left', 'retake-detail', [16, 280, 370, 126]),
  ],
  'retake-detail': [
    dismiss('retakes-ready', 'Back'),
    hit('Add a comment', 'retake-comment', [204, 430, 110, 112]),
    compare(),
  ],
  'retake-comment': [back('retake-detail', 'Cancel comment'), checkmark('Save comment', 'retake-detail')],
  'retake-markup': [back('retake-detail', 'Cancel markup'), checkmark('Save markup', 'retake-detail')],
};

export const miizPreviewVariants = {
  'capture-ready': { image: 'capture', description: 'Nine photos captured. Tap Finish to return to the photo list.', status: '9 photos captured' },
  'retake-captured': { image: 'retake-camera', description: 'Three updated photos captured. Tap Finish to return to the photo list.', status: '3 photos captured' },
  'markup-draft': { image: 'vm-markup', description: 'Example markup added. Tap the checkmark to save it.', markup: true },
  'ai-comments': { image: 'ai-comments', description: 'Mise AI suggests aligning the shoes with the same direction and spacing.' },
  'rs-ai-comments': { image: 'ai-comments', description: 'Anne views the AI suggestion for Front Display Left.' },
  'staff-comment': {
    image: 'change-detail',
    description: 'Miranda’s feedback for Front Display Left.',
    comment: 'Align the shoes to face the same direction and keep the spacing even, as shown in the reference photo.',
  },
};

export const miizPreviewLoading: Record<string, string> = {
  'vm-splash': 'vm-empty',
  'rs-splash': 'rs-stores',
};
