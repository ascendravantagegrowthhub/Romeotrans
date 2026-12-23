# Romeotrans benchmark

1. Put audio in `bench/data/<category>/` with a matching reference transcript:
   `interview1.mp3` + `interview1.txt` (hand-corrected, plain text).
   Categories: nigerian-english, phone-call, noisy, international.
2. Aim for 10-20 clips of 1-5 minutes each. Correct the reference by hand
   (a draft from either engine, then fixed by you, is the fastest way).
3. Run: `npx tsx --env-file=.env.local bench/run.ts`
4. Use the SUMMARY table to set routing in `lib/engines/index.ts`.
