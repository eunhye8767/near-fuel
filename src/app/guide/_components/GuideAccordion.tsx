// src/app/guide/_components/GuideAccordion.tsx

'use client';

import { useId, useState, type ReactNode } from 'react';
import styles from './GuideAccordion.module.scss';

interface GuideAccordionProps {
  title: string;
  meta: ReactNode;
  children: ReactNode;
}

export default function GuideAccordion({
  title,
  meta,
  children,
}: GuideAccordionProps) {
  const panelId = useId();
  const [isOpen, setIsOpen] = useState(true);

  const handleToggle = () => setIsOpen((open) => !open);

  return (
    <>
      <h2>
        <button
          type="button"
          className={styles.button}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={handleToggle}
        >
          <span className={styles.label}>{title}</span>
          {meta}
        </button>
      </h2>

      <div
        id={panelId}
        role="region"
        aria-label={`${title} 목록`}
        hidden={!isOpen}
      >
        {children}
      </div>
    </>
  );
}
