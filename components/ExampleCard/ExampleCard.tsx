import Image from 'next/image'
import Link from 'next/link'
import styles from './ExampleCard.module.css'

type ExampleCardProps = {
  link: string
  originalLink?: string
  thumbnail: string
  title: string
  lessonNumber?: number
  webSitePrefix?: string
}

export function ExampleCard({ link, originalLink, thumbnail, title, lessonNumber, webSitePrefix }: ExampleCardProps) {
  return (
    <li className={styles['card']}>
      <Image width={300} height={300} src={thumbnail} alt="" />
      <div className={styles['card__content']}>
        <h3 className={styles['card__title']}>
          {title}
          {/* {lessonNumber && <span>Lesson {lessonNumber}</span>} */}
        </h3>

        {/* <Link href={link}>
          <a 
            className={styles['card__sandbox-link']}
            target="_blank"
            rel="noreferrer">
            Open sandbox
          </a>
        </Link> */}
        {/* {originalLink && <Link href={originalLink}>
          <a 
            className={styles['card__sandbox-link']}
            target="_blank"
            rel="noreferrer">
            Open original example
          </a>
        </Link>} */}
        {webSitePrefix && (
          <a
            href={`https://${webSitePrefix}.three.zapzone.win`}
            className={styles['card__lesson-link']}
            target="_blank"
            rel="noreferrer">
            Open
          </a>
        )}
      </div>
    </li>
  )
}
