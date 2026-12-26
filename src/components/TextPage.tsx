import type { ReactNode } from "react";

export function TextPage({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <>
      <div className="band intro">
        <div className="in">
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
        </div>
      </div>
      <div className="band">
        <div className="in"><div className="prose">{children}</div></div>
      </div>
    </>
  );
}
