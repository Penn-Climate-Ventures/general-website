import React from "react"
import s from "styled-components"

import {Email, Subtitle, Text, UrlLink} from "../ui/Typography"
import {Container, PageLayout} from "../ui/layout"
import {Button} from "../ui/Button"

import gbmImage from "../images/gallery/1-IMG_2544.jpg"

import "../styles/base.scss"


const AboutImage = s.img`
  display: block;
  width: 100%;
  max-width: 800px;
  margin: 30px auto;
  border-radius: 10px;
  box-shadow: 0 0 10px 5px rgba(0, 0, 0, 0.2);
`

const CardGrid = s.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
  margin-top: 1.5rem;
`

const Card = s.div`
  padding: 20px 24px;
  border-radius: 16px;
  box-shadow: 0 3px 20px 1px #ddd;
`

const CardTitle = s.h3`
  font-size: 1.2rem;
  font-weight: bold;
  color: var(--c-accent-primary);
  margin-bottom: 0.75rem;
`

const ButtonRow = s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  margin: 2rem 0;
`

const programs = [
  {
    name: "Consulting",
    description:
      "Our largest committee. Student consultants and project leads work with climate startups, VC firms, utilities, and global corporations on real projects each semester, gaining hands-on experience and connections with companies that recruit from Penn.",
  },
  {
    name: "Policy",
    description:
      "Members partner with statewide environmental nonprofits to research and analyze legislative frameworks and create educational materials for innovative climate policy in Pennsylvania.",
  },
  {
    name: "EcoVenture Challenge",
    description: (
      <>
        Our Prize committee runs the{" "}
        <UrlLink href="https://ecoventure.pennclimateventures.org/" target="_blank" rel="noreferrer noopener">
          EcoVenture Challenge
        </UrlLink>
        , a free, fully remote climate pitch competition for high school and university students, judged by industry leaders and professors.
      </>
    ),
  },
  {
    name: "Events",
    description:
      "From socials and speaker panels to networking sessions, conference trips, and Penn Climate Week, our Events committee brings students and climate professionals together throughout the year.",
  },
  {
    name: "Marketing & Design",
    description:
      "This team shapes PCV's creative direction and public presence across social media, our newsletter, and this website.",
  },
  {
    name: "Operations",
    description:
      "Operations keeps PCV running: planning general body meetings, leading recruitment, managing finances, and producing our semesterly reports.",
  },
]

const AboutPage = () => {
  return (
    <PageLayout title="About PCV">
      <Container>
        <Subtitle>Who We Are</Subtitle>
        <Text>
          Penn Climate Ventures (PCV) is Penn's largest sustainability club. We bring together
          students interested in climate and entrepreneurship and connect them with the startups,
          companies, nonprofits, and policymakers working on climate solutions.
        </Text>
        <Text>
          Penn doesn't have on-campus recruiting for climate innovation, which makes it hard for
          students to break into the field. PCV helps close that gap through workshops, consulting
          projects, competitions, and events. Students get hands-on experience and build their
          network while helping our partners.
        </Text>

        <AboutImage src={gbmImage} alt="PCV general body meeting"/>

        <Subtitle>Our Goals</Subtitle>
        <ul>
          <li><Text>Build a strong recruiting pipeline from Penn into climate startups</Text></li>
          <li><Text>Bring climate into Penn's curriculum and campus conversation</Text></li>
          <li><Text>Be Penn's springboard for climate action</Text></li>
        </ul>

        <Subtitle>What We Do</Subtitle>
        <Text>
          PCV is organized into committees. Each focuses on a different way of moving climate
          work forward:
        </Text>
        <CardGrid>
          {programs.map(program => (
            <Card key={program.name}>
              <CardTitle>{program.name}</CardTitle>
              <Text>{program.description}</Text>
            </Card>
          ))}
        </CardGrid>

        <Subtitle>Get Involved</Subtitle>
        <Text>
          Any Penn student or affiliate interested in climate and entrepreneurship can join PCV as
          a general member. Committee applications open each semester. Companies and organizations
          interested in partnering with us can reach us at <Email/>.
        </Text>
        <ButtonRow>
          <Button href="/get-involved">Get Involved</Button>
          <Button href="/consulting">Explore Committees</Button>
          <Button href="/board">Meet the Board</Button>
        </ButtonRow>
      </Container>
    </PageLayout>
  )
}

export default AboutPage
