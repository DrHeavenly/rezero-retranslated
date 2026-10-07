export default function ProjectArt() {
  return (
    <div className="project-art" aria-hidden="true">
      <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
      <svg className="constellation" viewBox="0 0 400 420" fill="none">
        <path d="m74 148 77-64 72 38 92-50-25 181-95 94-44-263" stroke="currentColor" strokeOpacity=".18"/>
        <path d="m74 148 149-26 67 131-95 94" stroke="currentColor" strokeOpacity=".12"/>
        {[[74,148],[151,84],[223,122],[315,72],[290,253],[195,347]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="13" fill="currentColor" opacity=".035"/><path d={`M${x} ${y-6} Q${x+1} ${y-1} ${x+6} ${y} Q${x+1} ${y+1} ${x} ${y+6} Q${x-1} ${y+1} ${x-6} ${y} Q${x-1} ${y-1} ${x} ${y-6}Z`} fill="currentColor" opacity=".65"/></g>)}
      </svg>
      <div className="art-sheet art-sheet-back glass"><span className="art-language">Original Japanese</span><span className="japanese-type" lang="ja">原文</span><div className="art-lines"><i/><i/><i/><i/></div></div>
      <div className="art-sheet art-sheet-front glass"><div className="art-sheet-label"><span className="small-star">✧</span><span>Re:Translated</span></div><span className="art-title">Across languages.<br/>Every detail matters.</span><div className="art-lines"><i/><i/><i/><i/><i/></div><span className="art-bottom">JAPANESE <span>→</span> ENGLISH</span></div>
      <div className="art-caption glass"><span className="status-dot"/> A story worth reading closely.</div>
    </div>
  );
}
