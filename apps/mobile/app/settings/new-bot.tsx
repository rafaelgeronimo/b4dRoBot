import { CreateBotScreen } from "../../src/features/settings/CreateBotScreen.tsx";
import { PageTint } from "../../src/theme/page-tint.tsx";

export default function Screen() {
  return (
    <PageTint name="blue">
      <CreateBotScreen />
    </PageTint>
  );
}
