import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import Button from '../components/Button'

export default function NotFound() {
  return (
    <>
      <SEO path="/404" title="Page not found | Bhairav Express" description="The page you were looking for could not be found." />
      <PageHero
        crumb="Page not found"
        eyebrow="Error 404"
        title="This route doesn't lead anywhere"
        intro="The page you are looking for may have moved. Head back to the homepage or contact our team."
        image="transport"
      >
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <Button to="/">Back to Home</Button>
          <Button to="/contact" variant="outline">
            Contact Us
          </Button>
        </div>
      </PageHero>
    </>
  )
}
