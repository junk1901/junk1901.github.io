import Table from './documentation/Table.astro';
import DiagramViewer from './evidence/DiagramViewer.astro';
import EvidenceList from './evidence/EvidenceList.astro';
import RelatedCases from './troubleshooting/RelatedCases.astro';
import Callout from './ui/Callout.astro';
import EvalTable from './visualization/EvalTable.astro';
import Flow from './ui/Flow.astro';
import BarList from './visualization/BarList.astro';
import BeforeAfterBars from './visualization/BeforeAfterBars.astro';
import LoadPlot from './visualization/LoadPlot.astro';
import M from './visualization/M.astro';
import RangeBars from './visualization/RangeBars.astro';
import SecurityBar from './visualization/SecurityBar.astro';

/** MDX 본문에서 import 없이 쓰는 컴포넌트. */
export const mdxComponents = {
  Table,
  DiagramViewer,
  EvidenceList,
  RelatedCases,
  Callout,
  EvalTable,
  Flow,
  BarList,
  BeforeAfterBars,
  LoadPlot,
  M,
  RangeBars,
  SecurityBar,
};
