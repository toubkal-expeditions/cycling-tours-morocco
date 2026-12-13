import {origin} from "@/cyclingSeo";
import "./globals.css";
import "./tour.css";
import Header from "@/components/Header";
import QuickContact from "@/components/QuickContact";
import Footer from "@/components/Footer";
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
<script id="cyclingBusiness" type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
 "@context":"https://schema.org","@type":"Organization","@id":origin+"/#company",
 name:"Cycling Tours Morocco",alternateName:"Cycling Tours Morocco Company",url:origin+"/",
 telephone:"+212707222426",email:"info@cycling-tours-morocco.com",
 address:{"@type":"PostalAddress",streetAddress:"Center Imlil, Asni",addressLocality:"Imlil",addressRegion:"Marrakech",postalCode:"42152",addressCountry:"MA"}
})}}/>
        <Header />
        <main>{children}</main>
        <Footer />
        <QuickContact />
      </body>
    </html>
  );
}
