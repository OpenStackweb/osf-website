import React from 'react'
import { graphql } from 'gatsby'
import { connect } from 'react-redux'
import Layout from '../components/Layout'
import TopBar from '../components/TopBar'
import NavbarV2 from '../components/NavbarV2'
import SEO from '../components/SEO'
import LinkComponent from '../components/LinkComponent'
import Hero from '../components/Hero'
import '../style/modules/_sovereign-ai.scss'

const home = '/sovereign-ai/'

// Line icons for the six deployment patterns, keyed by the guide's route.
const icons = {
  openstack: 'M10 32H8a7 7 0 0 1-1-14 12 12 0 0 1 23-5 10 10 0 0 1 5 19h-2 M14 21h15v14H14z M18 25h7v6h-7z',
  ironic: 'M4 6h32v11H4z M4 23h32v11H4z M9 11.5h1m5 0h1m10 0h5 M9 28.5h1m5 0h1m10 0h5',
  kubernetes: 'M20 2 37 11 20 20 3 11z M3 19l17 9 17-9 M3 27l17 9 17-9',
  'confidential-ai': 'M20 2 35 8v10q0 13-15 20Q5 31 5 18V8z M13 19h14v10H13z M16 19v-4a4 4 0 0 1 8 0v4 M20 23v2',
  zuul: 'M3 9a4 4 0 1 0 8 0 4 4 0 1 0-8 0 M3 31a4 4 0 1 0 8 0 4 4 0 1 0-8 0 M7 13v14 M11 9h6q10 0 10 8 M17 27a10 10 0 1 0 20 0 10 10 0 1 0-20 0 M22 27l4 4 6-8',
  'kata-containers': 'M20 2 36 11v18L20 38 4 29V11z M4 11l16 9 16-9 M20 20v18 M12 7l16 9v8 M12 16v8l8 5',
}

const ArchitectureCard = ({ guide }) => {
  const { fields: { slug }, frontmatter: { title, subTitle } } = guide
  return (
    <LinkComponent href={slug} className="ds-quote-card ai-card">
      <svg aria-hidden="true" width="40" height="40" viewBox="0 0 40 40" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path d={icons[slug.split('/').filter(Boolean).pop()]} />
      </svg>
      <h3>{title}</h3>
      <p>{subTitle}</p>
      <span className="ai-read">Read the guide <span aria-hidden="true">→</span></span>
    </LinkComponent>
  )
}

const Landing = ({ page, guides }) => {
  const { aiWorkloads, aiAuthors, members, footer } = page.frontmatter
  return (
    <>
      <section id="architectures" className="ds-section ds-section-quotes">
        <div className="container">
          <h2 className="ds-section-title ds-section-title-light">Reference architectures</h2>
          <div className="ai-grid">
            {guides.map(guide => <ArchitectureCard key={guide.fields.slug} guide={guide} />)}
          </div>
        </div>
      </section>
      <section className="ds-section ds-section-resources">
        <div className="container">
          <h2 className="ds-section-title">AI workloads on OpenStack</h2>
          <div className="ds-resources-grid">
            {aiWorkloads.map(({ title, text, url }) => (
              <LinkComponent key={url} href={url} className="ds-resource-card">
                <h3>{title} <span aria-hidden="true">→</span></h3>
                <p>{text}</p>
              </LinkComponent>
            ))}
          </div>
        </div>
      </section>
      <section id="get-involved" className="ds-section ds-section-join">
        <div className="container">
          <h2 className="ds-section-title ds-section-title-light">Get involved</h2>
          <div className="ds-join-body" dangerouslySetInnerHTML={{ __html: page.html }} />
          <div className="ds-guide-links">
            <LinkComponent className="ds-join-button" href="https://www.openstack.org/openstack-for-ai/">
              Explore OpenStack for AI
            </LinkComponent>
            <LinkComponent className="ds-join-button" href="/digital-sovereignty/">
              Explore Digital Sovereignty
            </LinkComponent>
          </div>
        </div>
      </section>
      <section className="ds-section ds-section-members">
        <div className="container">
          <h2 className="ds-section-title">Contributors</h2>
          <p className="ai-authors">{aiAuthors.join(', ')}</p>
          <div className="ds-members-grid">
            {members.map(({ name, logoUrl }) => (
              <div className="ds-member-logo-wrapper" key={name}>
                <img src={logoUrl.replace(/^.*\/img\//, '/img/')} alt={name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <Hero content={footer} />
    </>
  )
}

const Guide = ({ page, guides }) => {
  const current = guides.findIndex(guide => guide.fields.slug === page.fields.slug)
  const previous = guides[current - 1]
  const next = guides[current + 1]
  return (
    <div className="ai-reader">
      <nav className="ai-contents" aria-label="On this page">
        <strong>On this page</strong>
        <a href="#overview">Architecture overview</a>
        {page.frontmatter.aiTopics?.map(({ anchor, title }) => (
          <a key={anchor} href={'#' + anchor}>{title}</a>
        ))}
        <a href="#use-cases">Key use cases</a>
        <a href="#benefits">Benefits of OpenInfra</a>
        <strong>Diagrams</strong>
        <div className="ai-figures">
          {page.frontmatter.aiFigures.map(number => (
            <a href={'#figure-' + number} key={number}>Fig. {number}</a>
          ))}
        </div>
        <LinkComponent href={home + '#architectures'}>← All architectures</LinkComponent>
      </nav>
      <div className="ai-chapter">
        <article className="ai-article" dangerouslySetInnerHTML={{ __html: page.html }} />
        <nav className="ai-pagination" aria-label="Reference architectures">
          {previous && (
            <LinkComponent href={previous.fields.slug}>
              <span>← Previous guide</span>{previous.frontmatter.title}
            </LinkComponent>
          )}
          <LinkComponent href={next ? next.fields.slug : home}>
            <span>{next ? 'Next guide →' : 'Back to overview →'}</span>
            {next ? next.frontmatter.title : 'Sovereign AI'}
          </LinkComponent>
        </nav>
      </div>
    </div>
  )
}

const SovereignAIPage = ({ data, isLoggedUser }) => {
  const { markdownRemark: page, series: { nodes: guides } } = data
  const { title, subTitle, seo, aiOrder } = page.frontmatter
  return (
    <Layout>
      <SEO seo={seo} />
      <div className="digital-sovereignty-page sovereign-ai-page">
        <div className="wrapper project-background">
          <TopBar />
          <NavbarV2 isLoggedUser={isLoggedUser} />
        </div>
        <main className="main">
          <header className="hero-project-content">
            {aiOrder && <LinkComponent href={home} className="ai-back">← Sovereign AI</LinkComponent>}
            <h1 className="hero-project-title">{title}</h1>
            <p className="hero-project-entry">{subTitle}</p>
            {!aiOrder && (
              <div className="ds-guide-links">
                <a href="#architectures" className="button button-red">Explore the architectures</a>
                <a href="#get-involved" className="button button-red">Get involved</a>
              </div>
            )}
          </header>
          {aiOrder ? <Guide page={page} guides={guides} /> : <Landing page={page} guides={guides} />}
        </main>
      </div>
    </Layout>
  )
}

export default connect(state => ({
  isLoggedUser: state.loggedUserState.isLoggedUser
}))(SovereignAIPage)

export const sovereignAIPageQuery = graphql`
  query SovereignAIPage($id: String!) {
    markdownRemark(id: { eq: $id }) {
      fields { slug }
      html
      frontmatter {
        seo {
          title
          description
          url
          image { publicURL }
          twitterUsername
        }
        title
        subTitle
        aiOrder
        aiFigures
        aiTopics { anchor title }
        aiAuthors
        aiWorkloads { title text url }
        members { name logoUrl }
        footer { title subTitle button buttonText display }
      }
    }
    series: allMarkdownRemark(
      filter: { frontmatter: { templateKey: { eq: "sovereign-ai-page" }, aiOrder: { ne: null } } }
      sort: { fields: [frontmatter___aiOrder], order: ASC }
    ) {
      nodes {
        fields { slug }
        frontmatter { title subTitle }
      }
    }
  }
`
