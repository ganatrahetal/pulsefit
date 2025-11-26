import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, ArrowLeft, User, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface ContactUsProps {
  onBack: () => void;
}

export function ContactUs({ onBack }: ContactUsProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: '8a0844f7-4977-4c39-8a39-92627bb4950f',
          subject: 'PulseFit Form',
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          inquiry_subject: formData.subject || 'General Inquiry',
          message: formData.message
        }),
      });

      const data = await response.json();

      if (data.success) {
        setIsSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      } else {
        setError(data.message || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
      console.error('Form submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 md:p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Button
          onClick={onBack}
          variant="ghost"
          className="text-white/70 hover:text-white hover:bg-white/10 mb-6"
        >
          <ArrowLeft className="mr-2 h-5 w-5" />
          Back
        </Button>

        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl text-white mb-4">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Touch</span>
          </h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Have questions about PulseFit? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {/* Contact Information */}
        <div className="space-y-6">
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-4">
              <Mail className="h-6 w-6 text-purple-400" />
            </div>
            <h3 className="text-xl text-white mb-2">Email</h3>
            <p className="text-white/60 break-all">hetalganatra0909@gmail.com</p>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-4">
              <Phone className="h-6 w-6 text-blue-400" />
            </div>
            <h3 className="text-xl text-white mb-2">Phone</h3>
            <p className="text-white/60">+1 (555) 123-4567</p>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
              <MapPin className="h-6 w-6 text-green-400" />
            </div>
            <h3 className="text-xl text-white mb-2">Office</h3>
            <p className="text-white/60">123 Fitness Street, Gym City, FC 12345</p>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 border-purple-500/30 backdrop-blur-sm p-6">
            <h3 className="text-xl text-white mb-2">Business Hours</h3>
            <p className="text-white/80 mb-1">Monday - Friday: 9am - 6pm</p>
            <p className="text-white/80">Saturday: 10am - 4pm</p>
            <p className="text-white/60 text-sm mt-2">Closed on Sundays and public holidays</p>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-2">
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-8">
            {isSuccess ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-10 w-10 text-green-400" />
                </div>
                <h3 className="text-3xl text-white mb-4">Message Sent Successfully!</h3>
                <p className="text-white/60 mb-8 max-w-md mx-auto">
                  Thank you for contacting us. We've received your message and will get back to you shortly.
                </p>
                <Button
                  onClick={() => setIsSuccess(false)}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/80 mb-2">
                      <User className="inline h-4 w-4 mr-2" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 mb-2">
                      <Mail className="inline h-4 w-4 mr-2" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/80 mb-2">
                      <Phone className="inline h-4 w-4 mr-2" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 mb-2">
                      <MessageSquare className="inline h-4 w-4 mr-2" />
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all"
                      placeholder="Inquiry about PulseFit"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/80 mb-2">
                    <MessageSquare className="inline h-4 w-4 mr-2" />
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all resize-none"
                    placeholder="Tell us about your inquiry..."
                  />
                </div>

                {error && (
                  <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">
                    {error}
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-3 h-5 w-5" />
                      Send Message
                    </>
                  )}
                </Button>

                <p className="text-white/40 text-sm text-center">
                  * Required fields. Your information will be kept confidential.
                </p>
              </form>
            )}
          </Card>
          {/* Additional Info Section */}
      <div className="max-w-6xl mx-auto mt-16">
        <Card className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-500/20 backdrop-blur-sm p-8 text-center">
          <h3 className="text-2xl text-white mb-4">Looking for Support?</h3>
          <p className="text-white/60 mb-6 max-w-2xl mx-auto">
            If you're an existing customer and need technical support, please visit our help center or contact your dedicated account manager.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              variant="outline"
              className="border-white/20 text-black hover:bg-white/10 backdrop-blur-sm"
            >
              Visit Help Center
            </Button>
            <Button
              variant="outline"
              className="border-white/20 text-black hover:bg-white/10 backdrop-blur-sm"
            >
              Schedule Demo
            </Button>
          </div>
        </Card>
      </div>
        </div>
        
      </div>

      
    </div>
  );
}