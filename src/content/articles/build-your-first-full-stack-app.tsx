import { ArticleTable } from '@/components/articles/ArticleTable';
import { CodeBlock } from '@/components/articles/CodeBlock';
import type { Article } from '@/types/article';

function Body() {
  return (
    <>
      <p>
        You can learn React, Node.js and databases one at a time and still get stuck when you try to
        join them. The way past that is to build one small app from start to finish. A task manager is
        a good choice: people sign up, add a task, tick it off and delete it.
      </p>
      <p>
        Build it in the order below. You can test each step before you start the next one, so when
        something breaks, you know where to look.
      </p>

      <h2>What you are building</h2>
      <ArticleTable
        label="The parts of the app"
        head={['Part', 'Tool', 'Its job']}
        rows={[
          ['Database', 'Supabase (Postgres)', 'Stores users and tasks'],
          ['API', 'Node.js and Express', 'Checks each request, then reads or saves data'],
          ['Screens', 'React with Vite', 'Everything the user sees and clicks'],
          ['Hosting', 'AWS', 'Puts the app online'],
        ]}
      />

      <h2>1. Start with Git</h2>
      <p>
        Create a GitHub repository before you write any code, and commit each time something works.
        Add <code>node_modules</code> and <code>.env</code> to <code>.gitignore</code> on the first
        day. If a secret key ever reaches GitHub, deleting the file is not enough, because the key
        stays in the history. You have to replace the key.
      </p>

      <h2>2. Create the table</h2>
      <p>One table is enough. Open the SQL Editor in Supabase and run this:</p>
      <CodeBlock label="SQL that creates the tasks table">{`
create table public.tasks (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  title text not null,
  done boolean not null default false,
  created_at timestamptz not null default now()
);

-- Logged-in users may use the table...
grant select, insert, update, delete
  on table public.tasks to authenticated;

-- ...but each person only sees and changes their own rows.
alter table public.tasks enable row level security;

create policy "Users manage their own tasks"
  on public.tasks for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
`}</CodeBlock>
      <p>
        The last part is called{' '}
        <a href="https://supabase.com/docs/guides/database/postgres/row-level-security">
          row level security
        </a>{' '}
        (RLS). The database itself now refuses to show one student another student’s tasks, even if
        you forget a filter in your server code.
      </p>

      <h2>3. Write four routes and test them without a screen</h2>
      <ArticleTable
        label="The four routes of the API"
        head={['Route', 'What it does', 'Status']}
        rows={[
          [<code key="list">GET /tasks</code>, 'Lists my tasks', '200'],
          [<code key="add">POST /tasks</code>, 'Adds a task', '201'],
          [<code key="edit">PATCH /tasks/:id</code>, 'Renames a task or ticks it off', '200'],
          [<code key="remove">DELETE /tasks/:id</code>, 'Removes a task', '204'],
        ]}
      />
      <p>This is the route that adds a task:</p>
      <CodeBlock label="Express route that adds a task">{`
app.post('/tasks', requireUser, async (req, res) => {
  const title = String(req.body?.title ?? '').trim();
  if (!title) return res.status(400).json({ error: 'Write a title first.' });

  const { data, error } = await req.supabase
    .from('tasks')
    .insert({ title })
    .select()
    .single();

  if (error) return res.status(500).json({ error: 'Could not save the task.' });
  res.status(201).json(data);
});
`}</CodeBlock>
      <p>
        Test every route in Postman before you write any React. Try the wrong things too: an empty
        title should give 400, and a request without a login should give 401. Later, when a screen
        does not work, you will know that the API is not the problem.
      </p>

      <h2>4. Check who is asking</h2>
      <p>
        Supabase handles sign-up, passwords and login, and gives each logged-in user a token. Your
        screens send that token with every request, and this function checks it before a route runs:
      </p>
      <CodeBlock label="Express middleware that checks the login token">{`
async function requireUser(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Log in first.' });

  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_PUBLISHABLE_KEY,
    {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: \`Bearer \${token}\` } },
    }
  );

  const { error } = await supabase.auth.getUser(token);
  if (error) return res.status(401).json({ error: 'Log in again.' });

  req.supabase = supabase;
  next();
}
`}</CodeBlock>
      <p>Two mistakes to avoid here:</p>
      <ul>
        <li>
          <strong>Hiding a button is not security.</strong> Anyone can call your API without opening
          your website, so the check has to be on the server.
        </li>
        <li>
          <strong>Do not use the secret key for this.</strong> Older projects call it{' '}
          <code>service_role</code>. It skips RLS, so every user could reach every task. It must
          never be in your React code either.
        </li>
      </ul>

      <h2>5. Build the screens</h2>
      <p>
        Run <code>npm create vite@latest</code> and choose React. You need three screens: sign up,
        log in and tasks. Plan four versions of the tasks screen:
      </p>
      <ul>
        <li>
          <strong>Loading:</strong> the request is still on its way.
        </li>
        <li>
          <strong>Empty:</strong> there are no tasks yet, so show how to add one.
        </li>
        <li>
          <strong>Failed:</strong> say what went wrong and offer to try again.
        </li>
        <li>
          <strong>Full:</strong> the normal list.
        </li>
      </ul>
      <p>It is easy to build only the last one. The other three are what make an app feel finished.</p>

      <h2>6. Put it online</h2>
      <p>
        Run the API on an AWS EC2 server, and put the built React files in S3 with CloudFront in
        front. Before that, set up an{' '}
        <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html">
          AWS Budgets
        </a>{' '}
        alert, so that AWS emails you if your costs pass the amount you set.
      </p>
      <p>If the app works on your laptop but not online, check these three things first:</p>
      <ul>
        <li>
          <strong>CORS:</strong> the API must allow requests from your website’s address.
        </li>
        <li>
          <strong>Settings:</strong> your <code>.env</code> file is not on the server, so its values
          have to be added there.
        </li>
        <li>
          <strong>HTTPS:</strong> a page on <code>https://</code> cannot call an API on{' '}
          <code>http://</code>.
        </li>
      </ul>

      <h2>Using AI tools</h2>
      <p>
        Use them to explain an error or to review your code. Keep one rule: do not commit a line that
        you cannot explain. In an interview, someone may point at any line and ask why it is there.
      </p>

      <h2>Is it finished?</h2>
      <ul className="checks">
        <li>A friend can open the link, sign up and add a task without your help.</li>
        <li>Two accounts cannot see each other’s tasks.</li>
        <li>The tasks are still there after a refresh.</li>
        <li>
          The README says what the app does and how to run it, and links to the live version.
        </li>
        <li>There are no keys in the repository.</li>
      </ul>
      <p>When all five are true, you have a real project to show.</p>
    </>
  );
}

export const firstFullStackApp: Article = {
  slug: 'build-your-first-full-stack-app',
  title: 'How to build your first full stack app, step by step',
  description:
    'Build a small task manager from an empty folder to a live link, in an order that lets you test every step.',
  topic: 'Full stack',
  cover: '/assets/articles/build-your-first-full-stack-app.png',
  coverAlt:
    'Diagram of a full stack app: a task list on screen, an API and a database, with arrows going both ways between them.',
  published: '2026-12-28',
  course: 'fullstack-ai',
  Body,
};
