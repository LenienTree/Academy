import { ArticleTable } from '@/components/articles/ArticleTable';
import { CodeBlock } from '@/components/articles/CodeBlock';
import type { Article } from '@/types/article';

function Body() {
  return (
    <>
      <p>
        Physical design takes a circuit written as code (RTL) and turns it into the exact shapes that
        a factory prints on silicon (a GDSII file). The tools are large and the reports are long, but
        the flow is a fixed sequence. Learn what goes in, what comes out and what can go wrong at each
        stage, and the reports start to make sense.
      </p>

      <h2>The flow at a glance</h2>
      <ArticleTable
        label="Stages of the physical design flow"
        head={['Stage', 'What happens', 'What you check']}
        rows={[
          ['1. Synthesis', 'RTL becomes a list of connected cells', 'Area, WNS, TNS'],
          ['2. Floorplan', 'Chip size, large blocks and pins are fixed', 'Utilization'],
          ['3. Power plan', 'Metal rings, straps and rails carry power', 'IR drop'],
          ['4. Placement', 'Every cell gets a position', 'Congestion, timing'],
          ['5. Clock tree', 'Buffers carry the clock across the chip', 'Skew, insertion delay'],
          ['6. Routing', 'Metal wires join the cells', 'DRC, antenna rules'],
          ['7. Sign-off', 'The finished layout is checked', 'Timing, DRC, LVS, IR drop, EM'],
        ]}
      />

      <h2>The files you will meet</h2>
      <ul>
        <li>
          <strong>Netlist (.v):</strong> the cells and how they are connected.
        </li>
        <li>
          <strong>SDC:</strong> the timing rules, such as the clock period.
        </li>
        <li>
          <strong>Liberty (.lib):</strong> the timing and power of each cell.
        </li>
        <li>
          <strong>LEF:</strong> the size and pins of each cell, and the metal layers.
        </li>
        <li>
          <strong>GDSII:</strong> the final layout.
        </li>
      </ul>

      <h2>Synthesis: read WNS and TNS together</h2>
      <p>
        Slack is the time a path has to spare. Negative slack means the path is too slow. WNS (worst
        negative slack) is the slack of the single worst path. TNS (total negative slack) adds up the
        negative slack of every failing endpoint.
      </p>
      <p>
        If WNS and TNS are almost the same, one or two paths are the problem. If WNS is small but TNS
        is large, many paths are failing by a little, and you may need to change the constraints or
        the design itself.
      </p>

      <h2>Floorplan: leave room to work</h2>
      <p>
        Utilization is the cell area divided by the core area. If the cells need 0.7 mm² and the core
        is 1 mm², utilization is 70%. Too high, and there is no space for wires or for the buffers
        added later. Too low, and you pay for empty silicon.
      </p>
      <p>
        Large blocks such as memories usually go along the edges, so that the standard cells keep one
        open area in the middle.
      </p>

      <h2>Power plan: watch the IR drop</h2>
      <p>
        Metal has resistance, so some voltage is lost on the way from the power pins to each cell.
        That loss is the IR drop. A cell that gets less voltage switches more slowly, so a weak power
        grid can turn into a timing problem.
      </p>

      <h2>Clock tree: two numbers to know</h2>
      <p>
        Insertion delay is the time the clock takes to travel from its source to a flip-flop. Skew is
        the difference in arrival time between two flip-flops. A good tree keeps both small.
      </p>

      <h2>Setup and hold</h2>
      <ArticleTable
        label="Setup compared with hold"
        head={['Question', 'Setup', 'Hold']}
        rows={[
          [
            'What does it ask?',
            'Does new data arrive before the clock edge?',
            'Does old data stay long enough after the clock edge?',
          ],
          ['When does it fail?', 'The path is too slow', 'The path is too fast'],
          [
            'What is the usual fix?',
            'Faster cells, shorter wires, less logic',
            'Add delay with buffers',
          ],
          ['Does a slower clock help?', 'Yes', 'No'],
        ]}
      />
      <p>
        The last row is the one to remember. A chip with a setup problem may still work at a lower
        speed. A chip with a hold problem may not work at any speed.
      </p>

      <h2>Routing and sign-off</h2>
      <p>
        Global routing plans where the wires will go, and detailed routing draws the actual metal and
        vias. During manufacturing a long wire can collect enough charge to damage a transistor gate,
        so antenna rules limit how much metal may connect to a gate. The router fixes a violation by
        moving to a higher metal layer or adding a diode.
      </p>
      <p>Then the finished layout goes through its final checks:</p>
      <ul>
        <li>
          <strong>Extraction</strong> works out the resistance and capacitance of the real wires.
        </li>
        <li>
          <strong>STA</strong> (static timing analysis) uses those values to check every path, at slow
          and fast conditions.
        </li>
        <li>
          <strong>DRC</strong> checks that the shapes follow the factory’s rules.
        </li>
        <li>
          <strong>LVS</strong> checks that the layout still matches the netlist.
        </li>
        <li>
          <strong>IR drop and EM</strong> check that the power grid is strong enough, and that no wire
          carries so much current that it wears out.
        </li>
      </ul>
      <p>
        A small late fix, made without repeating the whole flow, is called an ECO. When every check
        passes, the GDSII file is sent to the factory. That step is tape-out.
      </p>

      <h2>Practise for free</h2>
      <p>
        Tools from Cadence and Synopsys need licences.{' '}
        <a href="https://github.com/The-OpenROAD-Project/OpenROAD-flow-scripts">
          OpenROAD-flow-scripts
        </a>{' '}
        is open source and runs the full flow, from RTL to GDSII, with the SkyWater 130 nm process.
        You need Docker, on Linux or in WSL on Windows. Start with <code>gcd</code>, a tiny circuit:
      </p>
      <CodeBlock label="Commands that run the flow on the gcd design">{`
git clone https://github.com/The-OpenROAD-Project/OpenROAD-flow-scripts
cd OpenROAD-flow-scripts/flow
util/docker_shell make DESIGN_CONFIG=./designs/sky130hd/gcd/config.mk
util/docker_shell make gui_final DESIGN_CONFIG=./designs/sky130hd/gcd/config.mk
`}</CodeBlock>
      <p>
        The first <code>make</code> runs every stage, and the second opens the finished layout. Read
        the reports and write down the utilization, WNS, TNS, skew and number of DRC errors. Then
        change one thing, such as the clock period, and run it again. Being able to explain why the
        numbers moved is the skill you are building.
      </p>
    </>
  );
}

export const vlsiPhysicalDesignFlow: Article = {
  slug: 'vlsi-physical-design-flow',
  title: 'VLSI physical design flow: RTL to GDSII, step by step',
  description:
    'How a chip goes from code to a layout that a factory can make, and what to check at each stage.',
  topic: 'VLSI',
  cover: '/assets/articles/vlsi-physical-design-flow.png',
  coverAlt:
    'Drawing of a chip layout: pads around the edge, two memory blocks, rows of standard cells and a clock tree in orange.',
  published: '2026-12-28',
  course: 'vlsi',
  Body,
};
