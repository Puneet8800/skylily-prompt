# skylily-prompt

Interactive CLI prompts.

```ts
import { input, confirm, select } from 'skylily-prompt';
const name = await input('Name?');
const ok = await confirm('Continue?');
const choice = await select('Pick:', ['A', 'B', 'C']);
```

MIT © Skylily 🌸
