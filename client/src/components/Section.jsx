const Section = ({ title, children }) => (
  <div>
    <h3 className="text-xl font-semibold mb-4 text-blue-700">{title}</h3>
    {children}
  </div>
);

export default Section;
