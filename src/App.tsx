import './App.css'

function App() {
  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">Offizpal</span>
          </div>
          <ul className="nav-menu">
            <li><a href="#features">Features</a></li>
            <li><a href="#how-it-works">How It Works</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
          </ul>
          <div className="nav-buttons">
            <button className="btn-secondary">Sign In</button>
            <button className="btn-primary">Get Started</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-icon">🤖</span>
              <span>AI-Powered Project Management</span>
            </div>
            <h1 className="hero-title">
              Manage Projects Smarter with <span className="gradient-text">AI Intelligence</span>
            </h1>
            <p className="hero-description">
              Offizpal transforms how teams collaborate. Let AI handle the complexity while you focus on what matters. 
              Streamline workflows, automate tasks, and deliver projects faster than ever.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary btn-large">Start Free Trial</button>
              <button className="btn-outline btn-large">Watch Demo</button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">50K+</div>
                <div className="stat-label">Active Users</div>
              </div>
              <div className="stat">
                <div className="stat-number">98%</div>
                <div className="stat-label">Satisfaction Rate</div>
              </div>
              <div className="stat">
                <div className="stat-number">2M+</div>
                <div className="stat-label">Tasks Completed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="section-container">
          <div className="section-header">
            <h2>Powerful Features Built for Modern Teams</h2>
            <p>Everything you need to manage projects efficiently, powered by cutting-edge AI</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Smart Task Assignment</h3>
              <p>AI automatically assigns tasks to the right team members based on skills, workload, and availability.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Predictive Analytics</h3>
              <p>Get AI-powered insights on project timelines, resource allocation, and potential bottlenecks.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Workflow Automation</h3>
              <p>Automate repetitive tasks and approvals with intelligent workflows that learn and adapt.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>AI Assistant</h3>
              <p>Chat with your AI assistant to create tasks, generate reports, and get instant project updates.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3>Smart Integrations</h3>
              <p>Connect with your favorite tools. AI syncs data and suggests optimal workflows across platforms.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3>Real-time Collaboration</h3>
              <p>Work together seamlessly with live updates, comments, and AI-generated meeting summaries.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="how-it-works">
        <div className="section-container">
          <div className="section-header">
            <h2>Get Started in Minutes</h2>
            <p>Simple setup, powerful results</p>
          </div>
          <div className="steps-grid">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Create Your Workspace</h3>
              <p>Sign up and set up your team workspace in seconds. Invite team members effortlessly.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Let AI Learn Your Workflow</h3>
              <p>Our AI analyzes your team's patterns and suggests optimized workflows tailored to your needs.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Watch Productivity Soar</h3>
              <p>Sit back as AI handles scheduling, assignments, and keeps everyone on track automatically.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing">
        <div className="section-container">
          <div className="section-header">
            <h2>Choose Your Plan</h2>
            <p>Flexible pricing for teams of all sizes</p>
          </div>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>Starter</h3>
              <div className="price">
                <span className="currency">$</span>
                <span className="amount">0</span>
                <span className="period">/month</span>
              </div>
              <ul className="features-list">
                <li>✓ Up to 5 team members</li>
                <li>✓ Basic AI features</li>
                <li>✓ 10 GB storage</li>
                <li>✓ Email support</li>
              </ul>
              <button className="btn-outline">Get Started</button>
            </div>
            <div className="pricing-card featured">
              <div className="popular-badge">Most Popular</div>
              <h3>Professional</h3>
              <div className="price">
                <span className="currency">$</span>
                <span className="amount">29</span>
                <span className="period">/month</span>
              </div>
              <ul className="features-list">
                <li>✓ Up to 50 team members</li>
                <li>✓ Advanced AI automation</li>
                <li>✓ 100 GB storage</li>
                <li>✓ Priority support</li>
                <li>✓ Custom integrations</li>
                <li>✓ Advanced analytics</li>
              </ul>
              <button className="btn-primary">Start Free Trial</button>
            </div>
            <div className="pricing-card">
              <h3>Enterprise</h3>
              <div className="price">
                <span className="amount">Custom</span>
              </div>
              <ul className="features-list">
                <li>✓ Unlimited team members</li>
                <li>✓ Full AI capabilities</li>
                <li>✓ Unlimited storage</li>
                <li>✓ 24/7 dedicated support</li>
                <li>✓ Custom AI training</li>
                <li>✓ On-premise deployment</li>
              </ul>
              <button className="btn-outline">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials">
        <div className="section-container">
          <div className="section-header">
            <h2>Loved by Teams Worldwide</h2>
            <p>See what our customers have to say</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="rating">⭐⭐⭐⭐⭐</div>
              <p>"Offizpal's AI has completely transformed our project management. We're delivering projects 40% faster!"</p>
              <div className="author">
                <div className="author-name">Sarah Chen</div>
                <div className="author-role">Product Manager, TechCorp</div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="rating">⭐⭐⭐⭐⭐</div>
              <p>"The AI assistant is like having an extra team member. It predicts issues before they happen and keeps us on track."</p>
              <div className="author">
                <div className="author-name">Michael Rodriguez</div>
                <div className="author-role">CEO, StartupHub</div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="rating">⭐⭐⭐⭐⭐</div>
              <p>"We tried many tools, but Offizpal's intelligent automation is unmatched. It's a game-changer for remote teams."</p>
              <div className="author">
                <div className="author-name">Emily Johnson</div>
                <div className="author-role">Operations Lead, DesignStudio</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-container">
          <h2>Ready to Transform Your Project Management?</h2>
          <p>Join thousands of teams already using Offizpal to work smarter, not harder</p>
          <div className="cta-buttons">
            <button className="btn-primary btn-large">Start Free Trial</button>
            <button className="btn-outline-white btn-large">Schedule a Demo</button>
          </div>
          <p className="cta-note">No credit card required • 14-day free trial • Cancel anytime</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-column">
              <div className="footer-logo">
                <span className="logo-icon">⚡</span>
                <span className="logo-text">Offizpal</span>
              </div>
              <p>AI-powered project management for modern teams</p>
            </div>
            <div className="footer-column">
              <h4>Product</h4>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#integrations">Integrations</a></li>
                <li><a href="#updates">Updates</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About</a></li>
                <li><a href="#blog">Blog</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Resources</h4>
              <ul>
                <li><a href="#docs">Documentation</a></li>
                <li><a href="#help">Help Center</a></li>
                <li><a href="#community">Community</a></li>
                <li><a href="#api">API</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Offizpal. All rights reserved.</p>
            <div className="footer-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
