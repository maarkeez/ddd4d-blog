// Boards for sagas/tessavar-devlog/explore-ui-design-with-ai.
// Run: node boards/explore-ui-design-with-ai.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// The redesign broken into smaller steps, with the brief as the main deliverable.
function designWorkflow() {
  const top = BAR_H + 16;
  return [
    box('orange', col(1), 0, N, BAR_H, 'Main deliverable'),
    note('blue', col(0), top, 'Reflect on the existing design'),
    note('yellow', col(1), top, 'UI design brief'),
    note('blue', col(2), top, 'Redesign and implementation plan'),
    note('blue', col(3), top, 'Prototype'),
    note('blue', col(4), top, 'Explore asset improvements'),
  ].join('');
}

// The design pillars written in the brief.
function designPillars() {
  const top = BAR_H + 16;
  return [
    box('orange', 0, 0, col(4) + N, BAR_H, 'UI design brief: design pillars'),
    note('grey', col(0), top, 'Tactical clarity'),
    note('grey', col(1), top, 'World immersion'),
    note('grey', col(2), top, 'Pixel-art authenticity'),
    note('grey', col(3), top, 'Minimalism'),
    note('grey', col(4), top, 'Sustainable for a solo developer'),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/explore-ui-design-with-ai', {
  'design-workflow': {
    alt: 'Five notes left to right: reflect on the existing design, the UI design brief (marked as the main deliverable), the redesign and implementation plan, a prototype, and exploring asset improvements.',
    svg: designWorkflow(),
  },
  'design-pillars': {
    alt: 'An orange bar reads UI design brief: design pillars. Under it, five grey notes: tactical clarity, world immersion, pixel-art authenticity, minimalism, and sustainable for a solo developer.',
    svg: designPillars(),
  },
});
