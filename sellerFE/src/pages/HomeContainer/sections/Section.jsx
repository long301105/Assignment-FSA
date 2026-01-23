import Container from "../../../components/Layout/Home/Container"

export default function Section({ title, children }) {
  return (
    <section className="py-16">
      <Container>
        {title && (
          <h2 className="text-2xl font-bold mb-8">{title}</h2>
        )}
        {children}
      </Container>
    </section>
  )
}
