import { z } from 'zod';

export const CaptionWordSchema = z
  .object({
    word: z.string().min(1),
    startSec: z.number().min(0),
    endSec: z.number().positive(),
  })
  .refine((value) => value.endSec > value.startSec, {
    message: 'Caption word endSec must be greater than startSec',
    path: ['endSec'],
  });

export const CaptionCueSchema = z
  .object({
    startSec: z.number().min(0),
    endSec: z.number().positive(),
    text: z.string().min(1).max(42, 'Caption cue text must be 42 characters or fewer'),
    words: z.array(CaptionWordSchema).min(1).optional(),
  })
  .superRefine((cue, ctx) => {
    if (cue.endSec <= cue.startSec) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['endSec'],
        message: 'Caption cue endSec must be greater than startSec',
      });
    }

    if (!cue.words) {
      return;
    }

    for (let i = 0; i < cue.words.length; i += 1) {
      const current = cue.words[i];
      if (!current) {
        continue;
      }
      if (current.startSec < cue.startSec - 0.05 || current.endSec > cue.endSec + 0.05) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['words', i],
          message: 'Caption word timestamp falls outside parent cue window',
        });
      }
      if (i > 0) {
        const previous = cue.words[i - 1];
        if (previous && current.startSec < previous.endSec - 0.05) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['words', i, 'startSec'],
            message: 'Caption word timestamps must not overlap negatively',
          });
        }
      }
    }
  });

export const CaptionCueListSchema = z.array(CaptionCueSchema).superRefine((cues, ctx) => {
  for (let i = 1; i < cues.length; i += 1) {
    const previous = cues[i - 1];
    const current = cues[i];
    if (previous && current && current.startSec < previous.endSec - 0.05) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: [i, 'startSec'],
        message: 'Consecutive caption cues must not overlap beyond 0.05s tolerance',
      });
    }
  }
});

export const CaptionsBlockSchema = z.discriminatedUnion('source', [
  z.object({
    source: z.literal('inline'),
    cues: CaptionCueListSchema,
  }),
  z.object({
    source: z.literal('file'),
    file: z.string().min(1),
  }),
]);

export type CaptionWord = z.infer<typeof CaptionWordSchema>;
export type CaptionCue = z.infer<typeof CaptionCueSchema>;
export type CaptionsBlock = z.infer<typeof CaptionsBlockSchema>;
