import { ArticleTable } from '@/components/articles/ArticleTable';
import type { Article } from '@/types/article';

function Body() {
  return (
    <>
      <p>
        A row of polished screens shows that you can use Figma. A case study shows that you can find a
        problem, choose between options and check whether your answer works. Here is a structure that
        fits a student project.
      </p>

      <h2>Pick a small, real problem</h2>
      <p>
        “Redesign Instagram” is too big, and you cannot watch its users or see its numbers. Choose
        something near you: the mess menu, library seats, bus pass forms, registration for a college
        fest. You can meet the people who use it this week, and they will tell you what is wrong with
        it.
      </p>

      <h2>The structure</h2>
      <ArticleTable
        label="Sections of a case study"
        head={['Section', 'What to show']}
        rows={[
          ['1. Summary', 'The problem, your role, the result and one final screen, in a few lines'],
          ['2. Problem', 'Who has it, and what it costs them in time, money or stress'],
          ['3. Research', 'Who you spoke to, and the three to five things you learned'],
          ['4. Decisions', 'The options you tried, and why you dropped some. Make this the longest part'],
          ['5. Testing', 'What people did with your prototype, and what you changed'],
          ['6. Result', 'What improved, what did not, and what you would do next'],
        ]}
      />

      <h2>Ask about the past, not the future</h2>
      <p>
        “Would you use this app?” gets a polite yes. “Tell me about the last time you booked a seat”
        gets facts: what they tried, where they gave up, what they did instead.
      </p>
      <p>Then write down what you saw, not what you felt about it:</p>
      <ul>
        <li>
          <strong>Weak:</strong> “Users find the site confusing.”
        </li>
        <li>
          <strong>Strong:</strong> “Four of the six students I watched opened the menu twice before
          they found the booking page.”
        </li>
      </ul>

      <h2>Show the decisions, not only the screens</h2>
      <p>
        For each main screen, finish this sentence: “I tried A and B, and chose B because…” Put the
        rough sketches next to the final version. An idea you dropped for a good reason is better proof
        of thinking than a perfect screen with no story.
      </p>

      <h2>Test with five people</h2>
      <p>
        Give each person one task, such as “Book a seat for tomorrow evening”. Then stay quiet and
        watch. Note where they stop, go back or ask you something. Fix the biggest problem, and test
        again with new people.
      </p>
      <p>
        You do not need a big group. Nielsen Norman Group, a usability research firm, recommends{' '}
        <a href="https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/">
          testing with no more than five people
        </a>{' '}
        and running several small tests.
      </p>

      <h2>Be honest about the results</h2>
      <p>
        A student project has no sales figures, so do not invent any. Say what you measured: “In the
        first test, two of five people finished the booking. After the change, all five did.” If you
        did not measure anything, say what you would measure next.
      </p>
      <p>
        If it was a team project, say which parts were yours: “I did the research and the booking
        flow. My teammate did the visual design.”
      </p>

      <h2>Check the basics</h2>
      <ul>
        <li>
          Text is easy to read. The{' '}
          <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">
            WCAG accessibility rules
          </a>{' '}
          ask for a contrast of at least 4.5:1 for normal text and 3:1 for large text.
        </li>
        <li>Screens use real words and names, not “Lorem ipsum”.</li>
        <li>You have designed the empty and error versions of each screen, not only the perfect one.</li>
      </ul>

      <h2>Before you share it</h2>
      <ul className="checks">
        <li>The top of the page gives the problem and your role.</li>
        <li>Someone who reads only the headings can follow the story.</li>
        <li>The images are clear on a phone.</li>
        <li>The Figma prototype opens for someone who is not logged in to your account.</li>
        <li>You removed the names and faces of people you interviewed, unless they agreed.</li>
        <li>A friend who has never seen the project read it and could explain it back to you.</li>
      </ul>
    </>
  );
}

export const uiUxCaseStudy: Article = {
  slug: 'ui-ux-case-study',
  title: 'How to write a UI/UX case study for your portfolio',
  description:
    'Show how you think, not only the final screens. A simple structure for student projects, with examples.',
  topic: 'UI/UX',
  cover: '/assets/articles/ui-ux-case-study.png',
  coverAlt:
    'Drawing of a design taking shape: research notes on the left, a wireframe in the middle and the finished screen on the right.',
  published: '2026-12-28',
  course: 'ui-ux',
  Body,
};
