// frontend/src/components/Sparkline.jsx
import { Sparklines, SparklinesLine } from "react-sparklines";

export default function Sparkline({ data = [5,10,5,20,8,15], height = 40 }) {
  return (
    <Sparklines data={data} height={height}>
      <SparklinesLine style={{ fill: "rgba(0,255,255,0.12)" }} color="#00f2ff" />
    </Sparklines>
  );
}
