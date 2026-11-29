import Icon from './Icon'
import SectionHeading from './SectionHeading'
export default function Research() {
  return <section id="research" className="section"><div className="container">
    <SectionHeading label="Research & innovation" title="Exploring what’s" accent="possible." description="Applying computer vision to a real environmental challenge." />
    <article className="card research-layout">
      <div className="research-visual">
        <span>UNDERWATER OBJECT DETECTION</span>
        <svg viewBox="0 0 400 280" role="img" aria-label="Conceptual illustration of plastic bottle detection underwater">
          <path d="M0 195Q50 175 100 195T200 195T300 195T400 195M0 230Q50 210 100 230T200 230T300 230T400 230" stroke="#287e78" strokeWidth="1" fill="none" opacity=".45" />
          <g transform="rotate(22 200 140)" stroke="#75c4b7" strokeWidth="2" fill="#164c49"><rect x="184" y="61" width="32" height="18" rx="4" /><path d="M187 79v19l-20 24v83q33 16 66 0v-83l-20-24V79Z" /><path d="M169 139h62m-62 19h62m-62 20h62" fill="none" /></g>
          <rect x="128" y="46" width="146" height="198" rx="5" fill="none" stroke="#5eead4" strokeWidth="1.7" strokeDasharray="7 5" />
          <rect x="128" y="24" width="126" height="22" rx="3" fill="#0f766e" /><text x="139" y="39" fontFamily="monospace" fontSize="12" fill="white">CLASS: PLASTIC</text>
          <circle cx="85" cy="83" r="6" fill="none" stroke="#33867d" /><circle cx="310" cy="163" r="9" fill="none" stroke="#33867d" /><circle cx="302" cy="125" r="4" fill="none" stroke="#33867d" />
        </svg>
        <p>CONCEPTUAL DETECTION VISUALIZATION</p>
      </div>
      <div className="research-content"><span className="availability">Research in progress</span><h3>Reliable underwater plastic detection using deep learning.</h3><p>Investigating underwater plastic waste detection using computer vision and YOLOv8, with class-specific confidence thresholding to reduce false-positive detections.</p>
        <div className="research-objective"><h4>Research objective</h4><p>Improve detection reliability by evaluating precision, recall, F1-score, mAP, and false positives per image.</p></div>
        <div className="tag-list">{['Python', 'YOLOv8', 'PyTorch', 'OpenCV'].map((tool) => <span key={tool}>{tool}</span>)}</div>
        <div className="research-meta">Individual undergraduate research · University of Jaffna</div>
      </div>
    </article>
    <div className="research-areas">{[['scan', 'Computer vision'], ['cpu', 'Deep learning'], ['code', 'Object detection'], ['globe', 'Environmental technology']].map(([icon, label]) => <div key={label} className="card"><Icon name={icon} size={23} />{label}</div>)}</div>
  </div></section>
}
