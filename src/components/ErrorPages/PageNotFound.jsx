import { Link } from "react-router";
import { msg } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { useLingui } from "@lingui/react";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { PATHS } from "../../path";

export default function PageNotFound() {
  const { _ } = useLingui();

  useDocumentTitle(_(msg`Page introuvable (404)`));

  return (
    <section aria-labelledby="not-found-title">
      <h1 id="not-found-title">
        <Trans>Page introuvable (404)</Trans>
      </h1>
      <p>
        <Trans>Cette page est introuvable ou a été déplacée.</Trans>
      </p>
      <nav aria-label={_(msg`Liens de secours`)}>
        <Link to={PATHS.HOME.href}>
          <Trans>Accueil</Trans>
        </Link>
        {" · "}
        <Link to={PATHS.TODOS.href}>
          <Trans>Liste des tâches</Trans>
        </Link>
      </nav>
    </section>
  );
}