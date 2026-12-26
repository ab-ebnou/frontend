import { Link } from "react-router";
import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { useTodoContext } from "../../contexts/TodoContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { PATHS } from "../../path";

export default function Home() {
  const { selectors } = useTodoContext();
  const { _ } = useLingui();
  const stats = selectors.getStats();

  useDocumentTitle(_(msg`Accueil`));

  return (
    <section aria-labelledby="home-title">
      <h1 id="home-title">
        <Trans>Bienvenue</Trans>
      </h1>
      <p>
        <Trans>Voici un aperçu de vos tâches.</Trans>
      </p>
      <dl className="stats-summary">
        <div className="stats-summary__card">
          <dt>
            <Trans>Tâches à faire</Trans>
          </dt>
          <dd>{stats.active}</dd>
        </div>
        <div className="stats-summary__card">
          <dt>
            <Trans>Tâches terminées</Trans>
          </dt>
          <dd>{stats.completed}</dd>
        </div>
        <div className="stats-summary__card">
          <dt>
            <Trans>Total des tâches</Trans>
          </dt>
          <dd>{stats.total}</dd>
        </div>
      </dl>
      <Link className="primary-link" to={PATHS.TODOS.href}>
        <Trans>Voir la liste des tâches</Trans>
      </Link>
    </section>
  );
}