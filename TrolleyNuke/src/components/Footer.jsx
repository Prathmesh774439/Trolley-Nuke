// import React from 'react'

const Footer = () => {
  return (
    <div>
       {/* Footer */}
      <footer className="py-16">
        <div className="flex flex-col  md:flex-row justify-around gap-12">
          <div className="max-w-xs">
            <h2 className="text-2xl font-bold font-['Space_Grotesk',sans-serif] mb-3">
              Trolley<span className="text-(--primary)">Nuke</span>
            </h2>
            <p className="text-(--text-secondary) leading-relaxed">
              Curated essentials for people who care about craft. Buy less,
              buy better.
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <p className="text-sm font-semibold tracking-widest text-(--text-muted) mb-4">
                SHOP
              </p>
              <ul className="flex flex-col gap-2 text-(--text-secondary)">
                {["All Products", "About Us", "Cart"].map((item) => (
                  <li
                    key={item}
                    className="hover:text-(--primary) cursor-pointer transition-colors duration-200 w-fit"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold tracking-widest text-(--text-muted) mb-4">
                Categories
              </p>
              <ul className="flex flex-col gap-2 text-(--text-secondary)">
                {["Streetwear", "Tech", "Accessories", "Home", "Footwear"].map(
                  (item) => (
                    <li
                      key={item}
                      className="hover:text-(--primary) cursor-pointer transition-colors duration-200 w-fit"
                    >
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>

        <hr className="border-(--border) mt-12" />

        <div className="flex flex-col md:flex-row justify-between items-center mx-5 gap-4 pt-8">
          <p className="text-(--text-muted) text-sm text-center md:text-left">
            © 2025 TrolleyNuke. Built with intention — by Prathmesh Kolam.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Shipping"].map((item) => (
              <button
                key={item}
                className="text-(--text-muted) hover:text-(--primary) text-sm transition-colors duration-200 cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
