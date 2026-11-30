import React from 'react'
import PropTypes from 'prop-types'
import { graphql } from 'gatsby'
import Layout from '../components/Layout'
import Header from '../components/Header'
import TopBar from '../components/TopBar'
import NavbarV2 from '../components/NavbarV2'
import Hero from '../components/Hero'
import SEO from '../components/SEO'
import LinkComponent from '../components/LinkComponent'
import { connect } from 'react-redux'

import '../style/modules/_digital-sovereignty.scss'

const normalizeLogoUrl = (url) => {
  if (!url) return null
  // If Gatsby/fmImagesToRelative rewrote the path into ../../../static/..., recover the /img/... segment
  const imgIndex = url.indexOf('/img/')
  if (imgIndex !== -1) {
    return url.slice(imgIndex)
  }
  return url
}

export const DigitalSovereigntyPageTemplate = ({
  isLoggedUser,
  title,
  subTitle,
  footer,
  stanceHtml,
  quotes,
  relatedResources,
  joinHtml,
  labels,
  translationCredits,
  members,
}) => {
  return (
    <div className="digital-sovereignty-page">
      <div className="wrapper project-background">
        <TopBar />
        <NavbarV2 isLoggedUser={isLoggedUser} />
        <Header title={title} subTitle={subTitle} />
      </div>

      <main className="main">
        <div className="content">
          {/* Stance section - white background */}
          <section className="ds-section ds-section-stance">
            <div className="container">
              <div className="columns">
                <div className="column">
                  <div
                    className="ds-stance-body"
                    dangerouslySetInnerHTML={{ __html: stanceHtml }}
                  />
                  {translationCredits && (
                    <aside className="ds-translation-credits" aria-labelledby="ds-translation-heading">
                      <h2 id="ds-translation-heading">{translationCredits.title}</h2>
                      <ul>
                        {translationCredits.names.map(name => <li key={name}>{name}</li>)}
                      </ul>
                    </aside>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Quotes section - dark background, quote styling */}
          {quotes && quotes.length > 0 && (
            <section className="ds-section ds-section-quotes">
              <div className="container">
                <h2 className="ds-section-title ds-section-title-light">{labels.practice}</h2>
                <div className="ds-quotes-container">
                  {quotes.map((q, i) => (
                    <div key={i} className="ds-quote-card">
                      <p className="ds-quote-text">{q.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Related resources - light background, card grid 3 per row desktop */}
          {relatedResources && relatedResources.length > 0 && (
            <section className="ds-section ds-section-resources">
              <div className="container">
                <h2 className="ds-section-title">{labels.resources}</h2>
                <div className="ds-resources-grid">
                  {relatedResources.map((r, i) => {
                    const iconKey = r.icon || (i === 2 ? 'video' : 'article')
                    const iconPath = iconKey === 'video' ? '/img/video.svg' : '/img/article.svg'
                    const iconAlt = iconKey === 'video' ? labels.video : labels.article
                    return (
                    <LinkComponent
                      key={i}
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ds-resource-card"
                    >
                      <span className="ds-resource-card-icon">
                        <img
                          src={iconPath}
                          alt={iconAlt}
                        />
                      </span>
                      <span className="ds-resource-card-text">{r.title}</span>
                    </LinkComponent>
                  )})}
                </div>
              </div>
            </section>
          )}

          {/* Join Digital Sovereignty Working Group - dark background */}
          <section className="ds-section ds-section-join">
            <div className="container">
              <h2 className="ds-section-title ds-section-title-light">
                <span className="ds-section-title-sub">{labels.joinLead}</span>
                {labels.joinTitle}
              </h2>
              <div className="ds-join-body" dangerouslySetInnerHTML={{ __html: joinHtml }} />
              <div className="ds-join-cta">
                <LinkComponent
                  href="https://openinfrafoundation.formstack.com/forms/digital_sovereignty_wg_interest_form"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-join-button"
                >
                  {labels.joinButton}
                </LinkComponent>
              </div>
            </div>
          </section>

          {/* Members logos - light background, 6 then 5 per row desktop, 3 mobile */}
          {members && members.length > 0 && (
            <section className="ds-section ds-section-members">
              <div className="container">
                <h2 className="ds-section-title">
                  {labels.membersTitle}
                  <span className="ds-section-title-sub">{labels.membersSubtitle}</span>
                </h2>
                <div className="ds-members-grid">
                  {members.map((m, i) => {
                    const src = normalizeLogoUrl(m.logoUrl)
                    return (
                      <div key={i} className="ds-member-logo-wrapper">
                        {m.link ? (
                          <LinkComponent
                            href={m.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ds-member-logo-link"
                          >
                            {src ? (
                              <img src={src} alt={m.name} />
                            ) : (
                              <span className="ds-member-name">{m.name}</span>
                            )}
                          </LinkComponent>
                        ) : src ? (
                          <img src={src} alt={m.name} />
                        ) : (
                          <span className="ds-member-name">{m.name}</span>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>
          )}

          {footer?.display && (
            <Hero content={footer} />
          )}
        </div>
      </main>
    </div>
  )
}

DigitalSovereigntyPageTemplate.propTypes = {
  title: PropTypes.string,
  subTitle: PropTypes.string,
  footer: PropTypes.object,
  stanceHtml: PropTypes.string,
  quotes: PropTypes.array,
  relatedResources: PropTypes.array,
  joinHtml: PropTypes.string,
  labels: PropTypes.object.isRequired,
  translationCredits: PropTypes.object,
  members: PropTypes.array,
}

const DigitalSovereigntyPage = ({ isLoggedUser, data }) => {
  const { markdownRemark: post } = data
  const { frontmatter } = post

  // A thematic break in each landing page separates its introduction from the working group copy.
  const [stanceHtml, joinHtml] = (post.html || '').split(/<hr\s*\/?>/i)

  const quotes = frontmatter.quotes || []
  const relatedResources = frontmatter.relatedResources || []
  const members = data.roster.frontmatter.members || []

  return (
    <Layout lang={frontmatter.pageLanguage}>
      <SEO seo={frontmatter.seo ? frontmatter.seo : null} />
      <DigitalSovereigntyPageTemplate
        isLoggedUser={isLoggedUser}
        title={frontmatter.title}
        subTitle={frontmatter.subTitle}
        footer={frontmatter.footer}
        stanceHtml={stanceHtml}
        quotes={quotes}
        relatedResources={relatedResources}
        joinHtml={joinHtml}
        labels={frontmatter.sovereigntyLabels}
        translationCredits={frontmatter.translationCredits}
        members={members}
      />
    </Layout>
  )
}

DigitalSovereigntyPage.propTypes = {
  data: PropTypes.object.isRequired,
}

export default connect(state => ({
  isLoggedUser: state.loggedUserState.isLoggedUser
}), null)(DigitalSovereigntyPage)

export const digitalSovereigntyPageQuery = graphql`
  query DigitalSovereigntyPage($id: String!) {
    markdownRemark(id: { eq: $id }) {
      html
      frontmatter {
        seo {
          title
          description
          url
          image {
            childImageSharp {
              fluid(maxWidth: 640, quality: 64) {
                ...GatsbyImageSharpFluid
              }
            }
            publicURL
          }
          twitterUsername
        }
        title
        subTitle
        footer {
          title
          subTitle
          button
          buttonText
          display
        }
        quotes {
          text
        }
        relatedResources {
          title
          url
          icon
        }
        pageLanguage
        translationCredits {
          title
          names
        }
        sovereigntyLabels {
          practice
          resources
          video
          article
          joinLead
          joinTitle
          joinButton
          membersTitle
          membersSubtitle
        }
      }
    }
    roster: markdownRemark(fields: { slug: { eq: "/digital-sovereignty/" } }) {
      frontmatter {
        members {
          name
          logoUrl
          link
        }
      }
    }
  }
`
