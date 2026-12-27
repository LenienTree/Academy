import { ArticleTable } from '@/components/articles/ArticleTable';
import { CodeBlock } from '@/components/articles/CodeBlock';
import type { Article } from '@/types/article';

function Body() {
  return (
    <>
      <p>
        Web security is the skill of finding the weak points in a website before someone harmful does.
        You can learn it at home with free tools, as long as you follow one rule from the first day.
      </p>

      <h2>The rule: get permission first</h2>
      <p>
        Test only what you own, or what you have clear permission to test. Your college website, a
        friend’s blog and a local shop’s page are all off limits until the owner says yes in writing.
        Wanting to help does not count as permission.
      </p>
      <p>
        This is also the law. Using someone’s computer or network without permission is covered by
        section 43 of India’s Information Technology Act, and the owner can claim compensation. If it
        is done dishonestly or fraudulently,{' '}
        <a href="https://indiankanoon.org/doc/326206/">section 66</a> adds up to three years in prison,
        a fine of up to ₹5 lakh, or both.
      </p>

      <h2>Learn how the web works</h2>
      <p>You cannot find what is broken until you know how it normally works. Start with these:</p>
      <ul>
        <li>
          <strong>HTTP:</strong> requests, responses, methods and status codes
        </li>
        <li>
          <strong>Cookies and sessions:</strong> how a site remembers that you are logged in
        </li>
        <li>
          <strong>HTML and JavaScript:</strong> enough to read a page’s source
        </li>
        <li>
          <strong>SQL:</strong> enough to understand a <code>select</code> with a <code>where</code>
        </li>
        <li>
          <strong>Linux:</strong> moving around and reading files in the terminal
        </li>
      </ul>
      <p>
        A good first exercise: open your browser’s developer tools with <kbd>F12</kbd>, choose the
        Network tab and load any page. Read what your own browser sends and what comes back.
      </p>

      <h2>Practise where it is allowed</h2>
      <p>These places are built to be attacked, so you have permission from the start.</p>
      <ArticleTable
        label="Places to practise legally"
        head={['Place', 'What you get', 'Cost']}
        rows={[
          [
            <a key="portswigger" href="https://portswigger.net/web-security">
              Web Security Academy
            </a>,
            'Lessons and labs on every common web bug, from the makers of Burp Suite',
            'Free',
          ],
          [
            <a key="tryhackme" href="https://tryhackme.com/">
              TryHackMe
            </a>,
            'Guided rooms that begin with the basics',
            'Free plan with limits',
          ],
          [
            <a key="juice-shop" href="https://owasp.org/projects/juice-shop">
              OWASP Juice Shop
            </a>,
            'An unsafe online shop that you run on your own laptop',
            'Free',
          ],
          [
            <a key="bandit" href="https://overthewire.org/wargames/bandit/">
              OverTheWire Bandit
            </a>,
            'A game that teaches the Linux command line',
            'Free',
          ],
        ]}
      />
      <p>
        You will also want{' '}
        <a href="https://portswigger.net/burp/communitydownload">Burp Suite Community Edition</a>. It
        is free, and it lets you pause a request, change it and send it again.
      </p>

      <h2>Four bugs to understand first</h2>
      <ArticleTable
        label="Four common web bugs and their fixes"
        head={['Bug', 'What goes wrong', 'The fix']}
        rows={[
          [
            'SQL injection',
            'Text typed by a user is run as part of a database command',
            'Parameterised queries',
          ],
          [
            'Cross-site scripting (XSS)',
            'A page runs text typed by a user as code',
            'Encode what you print, and clean any HTML you accept',
          ],
          [
            'Broken access control',
            'Changing a number in the address shows someone else’s data',
            'Check on the server, on every request, that this user may see this record',
          ],
          [
            'Weak login',
            'Endless password guesses, or sessions that never end',
            'Limit the tries, add a second step at login, end old sessions',
          ],
        ]}
      />

      <h2>SQL injection in two lines</h2>
      <CodeBlock label="An unsafe and a safe database query">{`
// Unsafe: the user's text becomes part of the command
db.query(\`select * from users where email = '\${email}'\`);

// Safe: the text is sent separately from the command
db.query('select * from users where email = $1', [email]);
`}</CodeBlock>
      <p>
        Suppose someone types <code>{`' or '1'='1`}</code> as their email. The first line turns into a
        command that is true for every row, so the database returns every user. The second line only
        looks for a very strange email address, and finds nobody.
      </p>

      <h2>Use the OWASP Top 10 as a map</h2>
      <p>
        OWASP is a non-profit that lists the most serious web security risks. The{' '}
        <a href="https://top10.owasp.org/2025/">2025 list</a> is:
      </p>
      <ol>
        <li>Broken Access Control</li>
        <li>Security Misconfiguration</li>
        <li>Software Supply Chain Failures</li>
        <li>Cryptographic Failures</li>
        <li>Injection</li>
        <li>Insecure Design</li>
        <li>Authentication Failures</li>
        <li>Software or Data Integrity Failures</li>
        <li>Security Logging and Alerting Failures</li>
        <li>Mishandling of Exceptional Conditions</li>
      </ol>
      <p>Do not memorise it. Pick one, do a lab on it, and then move to the next.</p>

      <h2>Write down what you solve</h2>
      <p>
        After each lab, write half a page: what the bug was, how you found it and how to fix it. The
        last part matters most, because a company needs the fix more than the trick. Before you post a
        solution online, check whether the site allows it.
      </p>

      <h2>When you are ready for real websites</h2>
      <p>
        Some companies run bug bounty programmes, where they invite people to report bugs. Each one
        has a scope: a list of what you may test and how. Read it twice. Anything outside the scope is
        off limits, even on the same website.
      </p>
    </>
  );
}

export const startWebSecurity: Article = {
  slug: 'start-learning-web-security',
  title: 'How to start learning web security, legally',
  description:
    'What to learn first, where to practise for free, and the one rule that keeps you out of trouble.',
  topic: 'Cybersecurity',
  cover: '/assets/articles/start-learning-web-security.png',
  coverAlt:
    'Drawing of a login form and a shield: an SQL injection attempt is stopped, while a normal request reaches the database.',
  published: '2026-12-28',
  course: 'cybersecurity',
  Body,
};
