import React from 'react';
import './Home.css';
import { Navigation } from '@/components/Navigation';

const Home = () => {
    return (
        <>
            <Navigation />

            {/* HERO */}
            <section className="hero">
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <h1 className="display-4 fw-bold">Fire Power for the Toughest Cases</h1>
                    <p className="lead mb-4">Spurrell, Studer, & Ganger, PLLC is a team of lawyers who bring a winning approach to difficult cases. You, the client is who we work for.</p>
                    <a href="#contact" className="btn btn-gold btn-lg px-4">Schedule Consultation</a>
                </div>
            </section>

            {/* PRACTICE AREAS */}
            <section id="services" className="py-5">
                <div className="container">
                    <h2 className="section-title mb-4">Practice Areas</h2>

                    <div className="row g-4 mt-3">
                        <div className="col-md-3">
                            <a href="/personal-injury" className="text-decoration-none">
                                <div className="card service-card p-4 text-center h-100">
                                    <i className="fas fa-heart-pulse fa-3x text-primary mb-3"></i>
                                    <h5 className="fw-bold">Personal Injury</h5>
                                    <p>We know how to battle with insurance companies to get you the highest settlement possible.</p>
                                </div>
                            </a>
                        </div>

                        <div className="col-md-3">
                            <a href="/criminal-defense" className="text-decoration-none">
                                <div className="card service-card p-4 text-center h-100">
                                    <i className="fas fa-gavel fa-3x text-primary mb-3"></i>
                                    <h5 className="fw-bold">Criminal Defense</h5>
                                    <p>We aggressively defend individuals charged with a wide range of state and federal crimes.</p>
                                </div>
                            </a>
                        </div>

                        <div className="col-md-3">
                            <a href="/family-law" className="text-decoration-none">
                                <div className="card service-card p-4 text-center h-100">
                                    <i className="fas fa-users fa-3x text-primary mb-3"></i>
                                    <h5 className="fw-bold">Divorce & Family Law</h5>
                                    <p>We handle everything from establishing paternity and child support to complex divorces.</p>
                                </div>
                            </a>
                        </div>

                        <div className="col-md-3">
                            <a href="/police-abuse" className="text-decoration-none">
                                <div className="card service-card p-4 text-center h-100">
                                    <i className="fas fa-shield-alt fa-3x text-primary mb-3"></i>
                                    <h5 className="fw-bold">Police & Jail Abuse</h5>
                                    <p>We aim to hold public officials and law enforcement officers accountable for abuse and neglect.</p>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT */}
            <section id="about" className="py-5 bg-light">
                <div className="container">
                    <h2 className="section-title mb-4">About Our Firm</h2>

                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <p>Spurrell, Studer, & Ganger, PLLC is a team of lawyers who bring a winning approach to difficult cases. You, the client is who we work for. You can expect us to be easy to communicate with, knowledgeable and relentless in the courtroom.</p>
                            <p>Whether your case involves litigation over an accident or injury, a divorce or other family crisis or defense of a criminal charge, we are here for you.</p>

                            <ul className="mt-3">
                                <li>Easy to communicate with</li>
                                <li>Knowledgeable and relentless</li>
                                <li>Winning approach to difficult cases</li>
                            </ul>
                        </div>

                        <div className="col-md-6">
                            <img src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=60"
                                className="img-fluid rounded shadow" alt="Law Office" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ATTORNEYS */}
            <section id="team" className="py-5">
                <div className="container">
                    <h2 className="section-title mb-4">Our Attorneys</h2>

                    <div className="row g-4 justify-content-center">
                        <div className="col-md-4">
                            <div className="card attorney-card p-3 text-center h-100">
                                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=220&h=220" className="rounded-circle mx-auto mb-3" width="140" alt="Don Spurrell" />
                                <h5 className="fw-bold">Don Spurrell</h5>
                                <p>Partner</p>
                                <p className="small text-muted">Comprehensive training as a trial attorney. Tried over a hundred jury trials in civil and criminal cases.</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card attorney-card p-3 text-center h-100">
                                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=220&h=220" className="rounded-circle mx-auto mb-3" width="140" alt="Grace Studer" />
                                <h5 className="fw-bold">Grace Studer</h5>
                                <p>Partner</p>
                                <p className="small text-muted">Graduated with magna cum laude honors. Handles injury, accident, and family law cases.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTACT */}
            <section id="contact" className="py-5 bg-light">
                <div className="container">
                    <h2 className="section-title mb-4">Contact Us</h2>

                    <div className="row">
                        <div className="col-md-6 mb-4">
                            <form className="p-4 bg-white shadow-sm rounded">
                                <div className="mb-3">
                                    <label className="form-label">Name</label>
                                    <input className="form-control" placeholder="Your Name" />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input className="form-control" placeholder="Email Address" />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Message</label>
                                    <textarea className="form-control" rows={4} placeholder="Your Message"></textarea>
                                </div>
                                <button className="btn btn-primary px-4">Send</button>
                            </form>
                        </div>

                        <div className="col-md-6">
                            <h5 className="fw-bold">Office Location</h5>
                            <p>128 East Market Street, Johnson City, TN</p>
                            <h5 className="fw-bold mt-4">Phone</h5>
                            <p><a href="tel:423-926-9421" className="text-decoration-none text-dark"><i className="fas fa-phone me-2"></i> 423-926-9421</a></p>
                            <h5 className="fw-bold mt-4">Email</h5>
                            <p><a href="mailto:grace@johnsoncitylegal.com" className="text-decoration-none text-dark"><i className="fas fa-envelope me-2"></i> grace@johnsoncitylegal.com</a></p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="py-4 text-center" style={{ background: '#1a5f7a', color: 'white' }}>
                <p className="mb-0">&copy; {new Date().getFullYear()} Spurrell, Studer & Ganger, PLLC. All Rights Reserved.</p>
            </footer>
        </>
    );
};

export default Home;
