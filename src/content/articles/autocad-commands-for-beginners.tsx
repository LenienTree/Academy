import { ArticleTable } from '@/components/articles/ArticleTable';
import type { Article } from '@/types/article';

function Body() {
  return (
    <>
      <p>
        AutoCAD has hundreds of commands, but you need only about twenty to draw a complete room plan.
        Type the short form, press Enter, and follow what the command line asks for. Learn the ones
        below, then use them all in the exercise at the end.
      </p>

      <h2>Before you draw</h2>
      <ul>
        <li>
          Start from the <code>acadiso.dwt</code> template, which is set up for millimetres.
        </li>
        <li>
          Press <kbd>F3</kbd> to turn on object snap, so that new lines join exactly at corners and
          ends.
        </li>
        <li>
          Press <kbd>F8</kbd> to keep lines perfectly horizontal or vertical. Press it again to turn
          it off.
        </li>
        <li>
          Draw everything at its real size. A 4 metre wall is 4000 units long. You choose the scale
          later, when you print.
        </li>
      </ul>

      <h2>Draw</h2>
      <ArticleTable
        label="Commands for drawing"
        head={['Type', 'Command', 'Use it for']}
        rows={[
          [<kbd key="L">L</kbd>, 'LINE', 'Single straight lines'],
          [<kbd key="PL">PL</kbd>, 'PLINE', 'Joined lines that act as one object'],
          [<kbd key="REC">REC</kbd>, 'RECTANG', 'Rectangles, such as rooms and tables'],
          [<kbd key="C">C</kbd>, 'CIRCLE', 'Circles'],
          [<kbd key="A">A</kbd>, 'ARC', 'Curves, such as a door swing'],
        ]}
      />

      <h2>Change</h2>
      <ArticleTable
        label="Commands for changing a drawing"
        head={['Type', 'Command', 'Use it for']}
        rows={[
          [<kbd key="O">O</kbd>, 'OFFSET', 'A parallel copy at an exact distance'],
          [<kbd key="TR">TR</kbd>, 'TRIM', 'Cutting off the extra part of a line'],
          [<kbd key="EX">EX</kbd>, 'EXTEND', 'Making a line reach another one'],
          [<kbd key="F">F</kbd>, 'FILLET', 'Joining two lines at a corner'],
          [<kbd key="M">M</kbd>, 'MOVE', 'Moving things'],
          [<kbd key="CO">CO</kbd>, 'COPY', 'Copying things'],
          [<kbd key="RO">RO</kbd>, 'ROTATE', 'Turning things'],
          [<kbd key="MI">MI</kbd>, 'MIRROR', 'Making a flipped copy'],
          [<kbd key="E">E</kbd>, 'ERASE', 'Deleting things'],
        ]}
      />
      <p>
        In recent versions, TRIM starts in{' '}
        <a href="https://help.autodesk.com/view/ACD/2026/ENU/?guid=GUID-B1A185EF-07C6-4C53-A76F-05ADE11F5C32">
          Quick mode
        </a>
        . Every object counts as a cutting edge, so you only click the part you want to remove.
      </p>

      <h2>Two ways to select</h2>
      <ul>
        <li>
          <strong>Left to right</strong> (blue box): selects only what is completely inside.
        </li>
        <li>
          <strong>Right to left</strong> (green box): selects everything the box touches.
        </li>
      </ul>
      <p>When AutoCAD selects too much or too little, this is usually the reason.</p>

      <h2>Label and organise</h2>
      <ArticleTable
        label="Commands for labelling and organising a drawing"
        head={['Type', 'Command', 'Use it for']}
        rows={[
          [<kbd key="LA">LA</kbd>, 'LAYER', 'Keeping walls, doors and text apart'],
          [<kbd key="DLI">DLI</kbd>, 'DIMLINEAR', 'Straight dimensions'],
          [<kbd key="T">T</kbd>, 'MTEXT', 'Text'],
          [<kbd key="H">H</kbd>, 'HATCH', 'Filling walls and floors with a pattern'],
          [<kbd key="B">B</kbd>, 'BLOCK', 'Saving a door or window to use again'],
          [<kbd key="I">I</kbd>, 'INSERT', 'Placing a saved block'],
        ]}
      />
      <p>
        Make a layer for each kind of thing, and leave the colour of every object on ByLayer. Then you
        can change all the walls at once, or hide the text with one click.
      </p>

      <h2>Exercise: a 4 m × 3 m room</h2>
      <p>
        This is the drawing at the top of this page. Press Enter after everything you type. If a
        command is still asking for something when you finish a step, press Enter once more to end it.
      </p>
      <ol>
        <li>
          Type <kbd>LA</kbd>. Make the layers Walls, Doors and Notes, and set Walls as current.
        </li>
        <li>
          Type <kbd>REC</kbd>, then <kbd>0,0</kbd>, then <kbd>@4000,3000</kbd>. This is the inside of
          the room. To see all of it, type <kbd>Z</kbd>, then <kbd>E</kbd>.
        </li>
        <li>
          Type <kbd>O</kbd>, then <kbd>230</kbd>. Click the rectangle, then click outside it. You now
          have walls 230 mm thick, which is the usual one-brick wall in India.
        </li>
        <li>
          Type <kbd>L</kbd>, then <kbd>300,0</kbd>, then <kbd>@0,-230</kbd>. This is one side of the
          door opening.
        </li>
        <li>
          Type <kbd>O</kbd>, then <kbd>900</kbd>. Click that short line, then click to its right. This
          is the other side.
        </li>
        <li>
          Type <kbd>TR</kbd> and click the two wall lines between the short lines. The opening is
          clear.
        </li>
        <li>
          Set Doors as the current layer. Type <kbd>L</kbd> and draw the open door: start at the
          inside corner on the left of the opening, then type <kbd>@0,900</kbd>.
        </li>
        <li>
          Type <kbd>A</kbd>, then <kbd>C</kbd>. Click the bottom of the door, then the inside corner
          across the opening, then the top of the door. This is the door swing.
        </li>
        <li>
          Set Walls as current again. Type <kbd>H</kbd> and click between the two wall lines. If the
          pattern looks solid, raise its scale to about 20.
        </li>
        <li>
          Set Notes as current. Type <kbd>DIMSCALE</kbd>, then <kbd>50</kbd>, so that the numbers are
          the right size for a 1:50 print. Then type <kbd>DLI</kbd> and dimension two walls.
        </li>
      </ol>

      <h2>Check it on paper</h2>
      <p>
        Open a Layout tab with an A4 page, make a viewport with <kbd>MV</kbd> and set its scale to
        1:50. Print it, and measure the inside of the long wall with a ruler. It should be 80 mm,
        because 4000 ÷ 50 = 80. If it is, your drawing is truly to scale.
      </p>
      <p>
        Then close the file and draw the room again from memory. When you no longer look at the steps,
        you know the commands.
      </p>
    </>
  );
}

export const autocadCommands: Article = {
  slug: 'autocad-commands-for-beginners',
  title: 'AutoCAD for beginners: the 2D commands to learn first',
  description:
    'About twenty short commands are enough to draw a room plan. Learn them, then practise on a 4 m × 3 m room.',
  topic: 'AutoCAD',
  cover: '/assets/articles/autocad-commands-for-beginners.png',
  coverAlt:
    'Plan of a room 4000 mm long and 3000 mm wide, with hatched walls, a door and dimensions, and the OFFSET command below it.',
  published: '2026-12-28',
  course: 'autocad',
  Body,
};
