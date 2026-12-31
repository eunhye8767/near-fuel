// src/components/main/side-project/SideProject.tsx

import Image from 'next/image';
import phoneComplete from '@/assets/images/main/phone-complete.png';
import phoneFrame from '@/assets/images/main/phone-frame.png';
import { BREAKPOINT } from '@/constants/breakpoint';
import { IMAGE_WIDTH } from '@/constants/image-width';
import sideProject from '@/data/side-project.json';
import styles from './SideProject.module.scss';

// 폰 srcset 선택 기준 너비
const PHONE_SIZES = `(min-width: ${IMAGE_WIDTH.phone.maxScreen}px) ${IMAGE_WIDTH.phone.max}px, (min-width: ${BREAKPOINT.tablet}px) ${IMAGE_WIDTH.phone.tabletViewport}vw, ${IMAGE_WIDTH.phone.mobileViewport}vw`;
// 선택된 단계 순서
const ACTIVE_STEP_INDEX = sideProject.steps.length - 1;

export default function SideProject() {
  return (
    <section id="projects" className={styles['side-project']}>
      <div className={styles.body}>
        <h2 className={styles.label}>
          <span className={styles['label-mark']} aria-hidden="true">
            #
          </span>
          <span className={styles['label-text']}>SIDE PROJECT</span>
        </h2>
        <h3 className={styles.title}>{sideProject.title}</h3>
        <p className={styles.description}>{sideProject.description}</p>
        <ol role="list" className={styles.steps}>
          {sideProject.steps.map((step, index) => {
            const isActive = index === ACTIVE_STEP_INDEX;

            return (
              <li
                key={step}
                className={[styles.step, isActive && styles['is-active']]
                  .filter(Boolean)
                  .join(' ')}
                aria-current={isActive ? 'step' : undefined}
              >
                {step}
              </li>
            );
          })}
        </ol>
        <dl className={styles.specs}>
          {sideProject.specs.map((spec) => (
            <div key={spec.term} className={styles.spec}>
              <dt className={styles['spec-term']}>{spec.term}</dt>
              <dd className={styles['spec-text']}>{spec.text}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.phone}>
          <div className={styles.device}>
            <Image
              className={styles.screen}
              src={phoneComplete}
              alt="완성된 주유소 화면"
              sizes={PHONE_SIZES}
            />
            <Image
              className={styles.frame}
              src={phoneFrame}
              alt=""
              sizes={PHONE_SIZES}
            />
          </div>
        </div>
        <div className={styles.links}>
          {sideProject.links.map((link) => (
            <a
              key={link.text}
              className={styles.link}
              href={link.href || undefined}
              target={link.newWindow ? '_blank' : undefined}
              rel={link.newWindow ? 'noopener' : undefined}
              data-variant={link.variant}
            >
              <span className={styles['link-text']}>{link.text}</span>
              {link.newWindow && <span className="sr-only"> 새 창 열림</span>}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
