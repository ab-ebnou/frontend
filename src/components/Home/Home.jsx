import { Link } from "react-router";
import { Trans } from "@lingui/react/macro";
import { useTodoContext } from "../../contexts/TodoContext";
import { PATHS } from "../../path";

export default function Home() {
  const { selectors } = useTodoContext();
  const stats = selectors.getStats();

  return (
    <section aria-labelledby="home-title">
      <h1 id="home-title">
        <Trans>Bienvenue</Trans>
      </h1>
      <p>
        <Trans>Voici un aperçu de vos tâches.</Trans>
      </p>
      <dl>
        <div>
          <dt>
            <Trans>Tâches à faire</Trans>
          </dt>
          <dd>{stats.active}</dd>
        </div>
        <div>
          <dt>
            <Trans>Tâches terminées</Trans>
          </dt>
          <dd>{stats.completed}</dd>
        </div>
        <div>
          <dt>
            <Trans>Total des tâches</Trans>
          </dt>
          <dd>{stats.total}</dd>
        </div>
      </dl>
      <Link to={PATHS.TODOS.href}>
        <Trans>Voir la liste des tâches</Trans>
      </Link>
    </section>
  );
}
