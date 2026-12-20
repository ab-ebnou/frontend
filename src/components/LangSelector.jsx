import { Trans } from "@lingui/react/macro";
import { useLingui } from "@lingui/react";
import { activate } from "../i18n";

export default function LangSelector() {
  const { i18n } = useLingui();

  const handleChange = (event) => {
    activate(event.currentTarget.value);
  };

  return (
    <label className="app-header__language" htmlFor="language-selector">
      <Trans>Langue</Trans>
      {" "}
      <select
        id="language-selector"
        value={i18n.locale || "fr"}
        onChange={handleChange}
      >
        <option value="fr">Français</option>
        <option value="en">English</option>
      </select>
    </label>
  );
}
