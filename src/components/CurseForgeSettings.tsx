import { Badge } from "@/components/ui/badge";
import { useSettings } from "@/lib/settings";

export { validCurseForgeKey } from "@/lib/curseforge";

export function CurseForgeSettings() {
  const { settings } = useSettings();
  const say = (en: string, zh: string) => (settings.language === "zh" ? zh : en);
  return (
    <section
      className="jmcl-panel self-start space-y-3 p-(--jmcl-panel-padding)"
      aria-labelledby="curseforge-settings-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="curseforge-settings-title" className="text-base font-semibold tracking-tight">
          CurseForge
        </h2>
        <Badge variant="secondary">{say("Unavailable", "暂不可用")}</Badge>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {say(
          "CurseForge is temporarily unavailable. The CurseForge API key should be provided by the launcher rather than entered by users. Please use Modrinth for content search and .mrpack modpack imports.",
          "CurseForge 暂不可用。CurseForge API 密钥应由启动器内置提供，而非由用户手动填写；当前请使用 Modrinth 搜索内容或导入 .mrpack 整合包。",
        )}
      </p>
    </section>
  );
}
