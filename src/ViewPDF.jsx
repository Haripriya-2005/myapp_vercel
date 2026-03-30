function ViewPDF()
{
  return(
    <>
    <h2>View Book PDF</h2>

    <iframe
      src="/sample.pdf"
      width="600"
      height="500"
      title="book"
    />
    </>
  )
}

export default ViewPDF