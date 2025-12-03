import { Navigation } from "@/components/Navigation";
import { Calendar, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const TennesseeDUI = () => {
    return (
        <div className="min-h-screen">
            <Navigation />
            <main className="pt-24">
                {/* Header */}
                <section className="py-12 bg-gradient-to-br" style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
                    <div className="container px-4 mx-auto">
                        <div className="max-w-4xl mx-auto">
                            <Link to="/blog" className="inline-flex items-center gap-2 text-teal-700 hover:text-teal-800 mb-6">
                                <ArrowLeft className="h-4 w-4" />
                                Back to Blog
                            </Link>
                            <div className="mb-4">
                                <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full" style={{ backgroundColor: 'rgba(212, 197, 185, 0.2)', color: '#2d8a9e' }}>
                                    Criminal Defense
                                </span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#1a5f7a' }}>Tennessee DUI</h1>
                            <div className="flex items-center gap-4 text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    <span>April 22, 2023</span>
                                </div>
                                <span>•</span>
                                <span>3 min read</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Content */}
                <section className="py-16">
                    <div className="container px-4 mx-auto">
                        <div className="max-w-4xl mx-auto prose prose-lg">
                            <h2 className="text-3xl font-bold mb-4" style={{ color: '#1a5f7a' }}>DUI Charges in Tennessee & Obtaining Your Restricted Driver's License</h2>

                            <h3 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#2d8a9e' }}>The Charge</h3>
                            <p className="text-gray-700 leading-relaxed mb-6">
                                It is against the law for any person to operate a motor vehicle while under the influence of alcohol or drugs with a blood concentration level of 0.08% or greater.
                            </p>

                            <h3 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#2d8a9e' }}>Penalties</h3>
                            <div className="overflow-x-auto mb-6">
                                <table className="min-w-full border-collapse border border-gray-300">
                                    <thead>
                                        <tr style={{ backgroundColor: '#e8dfd6' }}>
                                            <th className="border border-gray-300 px-4 py-2 text-left">Type of Conviction</th>
                                            <th className="border border-gray-300 px-4 py-2 text-left">Jail Time</th>
                                            <th className="border border-gray-300 px-4 py-2 text-left">Fines</th>
                                            <th className="border border-gray-300 px-4 py-2 text-left">License Revocation Period</th>
                                            <th className="border border-gray-300 px-4 py-2 text-left">Vehicle Seizure</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td className="border border-gray-300 px-4 py-2">1st Conviction</td>
                                            <td className="border border-gray-300 px-4 py-2">Mandatory 48 hours and up to 11 months, 29 days<br />If BAC is 0.20% or more, mandatory 7 days and up to 11 months, 29 days</td>
                                            <td className="border border-gray-300 px-4 py-2">$350-$1500 Plus court costs</td>
                                            <td className="border border-gray-300 px-4 py-2">1 year</td>
                                            <td className="border border-gray-300 px-4 py-2">Does not apply</td>
                                        </tr>
                                        <tr style={{ backgroundColor: '#f9fafb' }}>
                                            <td className="border border-gray-300 px-4 py-2">2nd Conviction</td>
                                            <td className="border border-gray-300 px-4 py-2">45 days – 11 months, 29 days</td>
                                            <td className="border border-gray-300 px-4 py-2">$600-$3500 Plus court costs</td>
                                            <td className="border border-gray-300 px-4 py-2">2 years</td>
                                            <td className="border border-gray-300 px-4 py-2">Vehicle is subject to seizure and forfeiture</td>
                                        </tr>
                                        <tr>
                                            <td className="border border-gray-300 px-4 py-2">3rd Conviction</td>
                                            <td className="border border-gray-300 px-4 py-2">120 days – 11 months, 29 days</td>
                                            <td className="border border-gray-300 px-4 py-2">$1,100 - $10,000 Plus court costs</td>
                                            <td className="border border-gray-300 px-4 py-2">6 years</td>
                                            <td className="border border-gray-300 px-4 py-2">Vehicle is subject to seizure and forfeiture</td>
                                        </tr>
                                        <tr style={{ backgroundColor: '#f9fafb' }}>
                                            <td className="border border-gray-300 px-4 py-2">4th or subsequent Conviction (is a Class E felony)</td>
                                            <td className="border border-gray-300 px-4 py-2">365 days with a minimum of 150 consecutive days served</td>
                                            <td className="border border-gray-300 px-4 py-2">$3,000-$15,000 Plus court costs</td>
                                            <td className="border border-gray-300 px-4 py-2">8 years</td>
                                            <td className="border border-gray-300 px-4 py-2">Vehicle is subject to seizure and forfeiture</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <p className="text-gray-700 leading-relaxed mb-6">
                                In addition to the minimum penalties above, the Court will generally also require the following of a DUI offender:
                            </p>
                            <ul className="list-disc pl-6 mb-6 text-gray-700">
                                <li>11 months, 29 days supervised probation;</li>
                                <li>24 hours of community service; and</li>
                                <li>Participation in an alcohol and drug treatment program.</li>
                            </ul>

                            <h3 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#2d8a9e' }}>What is an implied consent violation?</h3>
                            <p className="text-gray-700 leading-relaxed mb-6">
                                If the police suspect you of driving under the influence, they can ask you to submit to further testing – i.e. a breath or blood test. Just by driving on a road in Tennessee, the law presumes that you have agreed to take a breath test. So, if you refuse, you violate the implied consent law. The punishment is suspension of your license for one year, but you may still be able to receive a restricted license. For information on how to obtain your restricted license, see the section below titled, "Can I still drive if I am convicted of a DUI."
                            </p>

                            <h3 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#2d8a9e' }}>How much will my DUI cost me?</h3>
                            <p className="text-gray-700 leading-relaxed mb-6">
                                With towing, bail, attorney fees, probation costs, high risk insurance, courts costs, and license reinstatement, your first offense average costs could add up to be well over $5,000.
                            </p>

                            <h3 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#2d8a9e' }}>Will my DUI be on my permanent record?</h3>
                            <p className="text-gray-700 leading-relaxed mb-6">
                                Yes. Once you plead guilty to a DUI, it becomes a permanent conviction on your criminal record. Currently, Tennessee DUI charges can never be taken off your criminal record. Tennessee law does permit charges that were dismissed and some substitute charges, i.e. Reckless Endangerment, to be erased after a probationary period or expunged from a criminal record after five years. Since implied consent violations are considered civil offenses, they are not eligible for expungement.
                            </p>

                            <h3 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#2d8a9e' }}>Can I still drive if I am convicted of a DUI?</h3>
                            <p className="text-gray-700 leading-relaxed mb-6">
                                Generally, yes. The Court may sign an Order for Restricted Driver License. You will only have 10 days from the date the order is signed to do the following:
                            </p>
                            <ul className="list-disc pl-6 mb-6 text-gray-700">
                                <li><strong>Obtain SR-22 Insurance.</strong> You will need to show proof of liability insurance with the State by obtaining SR-22 insurance through an insurance company. This is a form of "high liability" insurance that most large insurance companies offer.</li>
                                <li><strong>Have an Interlock Device Installed.</strong> The Department of Safety and Homeland Security's website has a list of ignition interlock providers. Once your ignition interlock device has been installed you will have to wait up to 48 hours before going to a Driver Services Center to apply for a restricted license. This is because Driver Services cannot accept a paper copy of your installation report and so you must allow them time to electronically post the report.</li>
                            </ul>

                            <p className="text-gray-700 leading-relaxed mb-6">
                                After you obtain SR-22 insurance and have your interlock device installed, you will need to go to a Driver Services licensing center to obtain your restricted license. The Department of Safety and Homeland Security's website also has a list of Driver Services Centers.
                            </p>

                            <p className="text-gray-700 leading-relaxed mb-6">
                                Remember you will need the following before you can apply for your restricted license at a Driver Services Center:
                            </p>
                            <ul className="list-disc pl-6 mb-6 text-gray-700">
                                <li>Proof of interlock installation (the interlock company will submit this electronically into their database);</li>
                                <li>Proof of your SR-22 insurance; and</li>
                                <li>Your Order for Restricted Driver License from the Court.</li>
                            </ul>

                            <p className="text-gray-700 leading-relaxed mb-6">
                                When you apply, you will be issued a 90-day restricted interim driver license. The application is then sent to the Driver Services Central Office for review. Once the license is approved, the Restricted Driver License is mailed to the address on file. If you have any further questions, call the Driver Services Restricted License Information Line at (615) 251-5250.
                            </p>

                            <h3 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#2d8a9e' }}>How can an Attorney help?</h3>
                            <p className="text-gray-700 leading-relaxed mb-6">
                                Facing a DUI can be nerve-racking, embarrassing, and overwhelming. Our office has represented hundreds of individuals in the Tri-Cities community facing DUI charges. We have the experience and knowledge to protect your rights. We can fight to suppress wrongfully obtained evidence, negotiate a plea deal with prosecutors, and even take your case to trial if the facts are in your favor. To learn more about the ways we can help, or to schedule a consultation, contact us today at (423) 926-9421.
                            </p>

                            <div className="bg-gray-100 border-l-4 border-teal-600 p-4 my-8">
                                <p className="text-sm text-gray-600 italic">
                                    ***Please note, this blog post is for informational purposes only and is not a substitute for legal advice. Please do not act or refrain from acting based on anything you read.***
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-16" style={{ background: '#f5f5f5' }}>
                    <div className="container px-4 mx-auto">
                        <div className="max-w-3xl mx-auto text-center">
                            <h2 className="text-3xl font-bold mb-4" style={{ color: '#1a5f7a' }}>Need Legal Help with a DUI?</h2>
                            <p className="text-xl text-muted-foreground mb-8">
                                Contact us today for a consultation. We're here to help you navigate this challenging time.
                            </p>
                            <Link to="/contact">
                                <button className="px-8 py-3 rounded-md font-semibold text-white transition-colors" style={{ backgroundColor: '#1a5f7a' }}>
                                    Schedule Your Consultation
                                </button>
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
            <footer className="py-4 text-center" style={{ background: '#1a5f7a', color: 'white' }}>
                <p className="mb-0">&copy; {new Date().getFullYear()} Spurrell, Studer & Ganger, PLLC. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default TennesseeDUI;
