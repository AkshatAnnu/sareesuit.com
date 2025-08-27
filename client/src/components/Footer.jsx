import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-slate-200 mt-16">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand Info */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center">
                                <span className="text-white font-bold text-lg">A</span>
                            </div>
                            <div>
                                <h3 className="font-merriweather font-bold text-lg text-slate-900">
                                    Annu Suit & Saree
                                </h3>
                                <p className="text-xs text-slate-500">Vikreta, Gurgaon</p>
                            </div>
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            Premium traditional Indian clothing for the modern woman.
                            Discover exquisite sarees and elegant suits crafted with
                            timeless beauty and contemporary style.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-slate-500 hover:text-red-600 transition-colors">
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-slate-500 hover:text-red-600 transition-colors">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-slate-500 hover:text-red-600 transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="font-semibold text-slate-900">Quick Links</h4>
                        <div className="space-y-2">
                            <Link to="/sarees" className="block text-slate-500 hover:text-red-600 transition-colors">
                                Sarees
                            </Link>
                            <Link to="/suits" className="block text-slate-500 hover:text-red-600 transition-colors">
                                Suits
                            </Link>
                            <Link to="/collections" className="block text-slate-500 hover:text-red-600 transition-colors">
                                Collections
                            </Link>
                            <Link to="/new-arrivals" className="block text-slate-500 hover:text-red-600 transition-colors">
                                New Arrivals
                            </Link>
                            <Link to="/sale" className="block text-slate-500 hover:text-red-600 transition-colors">
                                Sale
                            </Link>
                        </div>
                    </div>

                    {/* Customer Service */}
                    <div className="space-y-4">
                        <h4 className="font-semibold text-slate-900">Customer Service</h4>
                        <div className="space-y-2">
                            <Link to="/about" className="block text-slate-500 hover:text-red-600 transition-colors">
                                About Us
                            </Link>
                            <Link to="/size-guide" className="block text-slate-500 hover:text-red-600 transition-colors">
                                Size Guide
                            </Link>
                            <Link to="/shipping" className="block text-slate-500 hover:text-red-600 transition-colors">
                                Shipping Info
                            </Link>
                            <Link to="/returns" className="block text-slate-500 hover:text-red-600 transition-colors">
                                Returns & Exchange
                            </Link>
                            <Link to="/contact" className="block text-slate-500 hover:text-red-600 transition-colors">
                                Contact Us
                            </Link>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h4 className="font-semibold text-slate-900">Get in Touch</h4>
                        <div className="space-y-3">
                            <div className="flex items-start space-x-3">
                                <MapPin className="h-5 w-5 text-red-600 mt-0.5" />
                                <div className="text-sm text-slate-600">
                                    <p>Shop No. 45, Sector 14</p>
                                    <p>Gurgaon, Haryana 122001</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Phone className="h-5 w-5 text-red-600" />
                                <span className="text-sm text-slate-600">+91 98765 43210</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Mail className="h-5 w-5 text-red-600" />
                                <span className="text-sm text-slate-600">info@annusaree.com</span>
                            </div>
                        </div>
                        <div className="pt-2">
                            <p className="text-xs text-slate-500">
                                <strong>Store Hours:</strong><br />
                                Mon - Sat: 10:00 AM - 8:00 PM<br />
                                Sunday: 11:00 AM - 7:00 PM
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-200 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} Annu Suit & Saree Vikreta. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link to="/privacy" className="text-sm text-slate-500 hover:text-red-600 transition-colors">
                            Privacy Policy
                        </Link>
                        <Link to="/terms" className="text-sm text-slate-500 hover:text-red-600 transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
