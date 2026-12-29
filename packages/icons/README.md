# @acviss/icons

Acviss icons: the full [Phosphor Icons](https://phosphoricons.com) set plus `AcIcon`, a small wrapper that applies Acviss sizes (16, 20, 24) and the two weights used in the design system (Outline = `regular`, Filled = `fill`).

```tsx
import { AcIcon, MagnifyingGlass } from '@acviss/icons';

<AcIcon icon={MagnifyingGlass} />                       // 20px outline, decorative
<AcIcon icon={MagnifyingGlass} size={24} weight="fill" />
<AcIcon icon={MagnifyingGlass} label="Search" />        // announced by screen readers
```

Icons take their colour from the surrounding text (`currentColor`). Every Phosphor icon can also be imported directly by name from this package.

Phosphor Icons is MIT licensed, see THIRD-PARTY-NOTICES.md in the repository root.
