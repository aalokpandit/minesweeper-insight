<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep probability explanations derived from the exact solver's cached counting evidence, not a second solver or hidden mine positions; assemble reasoning and scenario rows only for a cell whose dwell timer expires, so clicks calculate the heatmap without deriving every explanation.
- Select safest-cell highlights from the cached heatmap through the shared minimum-risk selector, so highlighting never reruns the solver or derives explanations.
- Keep elapsed timing in the browser-safe game timer hook and end-state rules in the game-result helpers, so final times and mine/flag presentation can be tested independently of the solver.
- Use the shared toggleCellFlag helper for mouse and touch marking, keeping the two-state rule testable and consistent.
