import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Bath, BedDouble, BadgeDollarSign, Briefcase, Building2, ChevronDown, ChevronLeft, ChevronRight, Heart, Link2, Mail, MapPin, Maximize, Phone, Share2, ShieldCheck, Star, Store, Users, Wallet } from 'lucide-react'
import { agents, cities, listings, reviews, type Listing } from '../data'

export const Route = createFileRoute('/')({ component: Home })

const money = (n: number) => '$' + n.toLocaleString('en-US')

function Logo() {
  return (
    <a href="#top" className="logo" aria-label="Homeward home">
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
        <path d="M15 2 27 10v14a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V10z" fill="#B9A6F7" />
        <path d="M15 2 3 10v8l12-8 12 8v-8z" fill="#F29CC6" />
      </svg>
      Homeward
    </a>
  )
}

const PHOTO_IDS = ['URD4NdWyd60', '-etw_RV6saw', 'wvqHsEFMw3k', 'Xs0Run-Z5aw']
const PHOTO_POS = ['50% 60%', '50% 40%', '50% 55%', '30% 50%', '70% 50%', '50% 30%']
const photoUrl = (n: number, w = 1000) => `https://unsplash.com/photos/${PHOTO_IDS[n % PHOTO_IDS.length]}/download?force=true&w=${w}`

function Photo({ n, alt = '', w = 1000, h = 600, eager = false }: { n: number; alt?: string; w?: number; h?: number; eager?: boolean }) {
  return (
    <img
      src={photoUrl(n, w)}
      alt={alt}
      width={w}
      height={h}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: PHOTO_POS[n % PHOTO_POS.length],
        display: 'block',
        background: '#E9DFFB',
      }}
    />
  )
}

function Card({ l, saved, toggle }: { l: Listing; saved: boolean; toggle: () => void }) {
  return (
    <article className="listing">
      <div className="thumb">
        <Photo n={l.id + 1} alt={l.name} w={600} h={300} />
        <button
          className={'heart' + (saved ? ' on' : '')}
          onClick={toggle}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${l.name} from saved` : `Save ${l.name}`}
        >
          <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="info">
        <span className="tag">Featured</span>
        <p className="price">{money(l.price)}<small>/month</small></p>
        <h3>{l.name}</h3>
        <p className="muted">{l.address}</p>
        <ul className="specs">
          <li><BedDouble size={15} />{l.beds} Beds</li>
          <li><Bath size={15} />{l.baths} Baths</li>
          <li><Maximize size={15} />{l.area}x{l.area + 1} m²</li>
        </ul>
      </div>
    </article>
  )
}

function Select({ icon, label, value, onChange, options }: { icon: React.ReactNode; label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <label className="field">
      <span className="ico">{icon}</span>
      <span className="field-body">
        <small>{label}</small>
        <select value={value} onChange={e => onChange(e.target.value)}>
          {options.map(o => <option key={o}>{o}</option>)}
        </select>
      </span>
      <ChevronDown size={14} />
    </label>
  )
}

const initials = (n: string) => n.split(' ').map(p => p[0]).join('')

function Home() {
  const [loc, setLoc] = useState('Any location')
  const [price, setPrice] = useState('Any price')
  const [type, setType] = useState('Any type')
  const [searched, setSearched] = useState(false)
  const [saved, setSaved] = useState<number[]>([])
  const [rev, setRev] = useState(0)
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const maxP = price === 'Under $2,500' ? 2500 : price === '$2,500–$4,500' ? 4500 : Infinity
  const minP = price === '$2,500–$4,500' ? 2500 : price === 'Over $4,500' ? 4500 : 0
  const shown = searched
    ? listings.filter(l => (loc === 'Any location' || l.city === loc) && (type === 'Any type' || l.type === type) && l.price >= minP && l.price <= maxP)
    : listings.slice(0, 3)

  const toggle = (id: number) => setSaved(s => (s.includes(id) ? s.filter(x => x !== id) : [...s, id]))
  const go = (n: number) => setRev((rev + n + reviews.length) % reviews.length)
  const r = reviews[rev]

  return (
    <div id="top">
      <header className="wrap nav">
        <Logo />
        <nav aria-label="Main">
          <a href="#listings">Home</a>
          <a href="#listings">Properties</a>
          <a href="#agents">Agents</a>
          <a href="#cities">Pages <ChevronDown size={13} /></a>
        </nav>
        <a className="btn ghost" href="#newsletter">Contact Us</a>
      </header>

      <section className="hero">
        <div className="wrap hero-top">
          <h1>We help people to realize their dream <span className="pill" /> <span className="pill alt" aria-hidden="true" /></h1>
          <p className="lede">We are creative people who provide the best way to you who want to have a new comfortable and suitable place to live.</p>
        </div>
        <form
          className="wrap search"
          onSubmit={e => {
            e.preventDefault()
            setSearched(true)
            document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          <Select icon={<MapPin size={15} />} label="Location" value={loc} onChange={setLoc} options={['Any location', 'Hull', 'London', 'Highland Lake']} />
          <Select icon={<Wallet size={15} />} label="Price" value={price} onChange={setPrice} options={['Any price', 'Under $2,500', '$2,500–$4,500', 'Over $4,500']} />
          <Select icon={<Building2 size={15} />} label="Type of Property" value={type} onChange={setType} options={['Any type', 'Apartment', 'Studio', 'Office']} />
          <button className="btn dark" type="submit">Browse Property</button>
        </form>
        <div className="hero-art">
          <Photo n={0} alt="Modern house with a large front yard" w={1600} h={450} eager />
        </div>
      </section>

      <section className="wrap sec" id="listings">
        <div className="head">
          <h2>{searched ? 'Search results' : 'Featured Listings'}</h2>
          {searched ? (
            <button className="more" onClick={() => { setSearched(false); setLoc('Any location'); setPrice('Any price'); setType('Any type') }}>
              Clear filters
            </button>
          ) : (
            <a className="more" href="#listings">Browse All Featured <ArrowRight size={14} /></a>
          )}
        </div>
        {shown.length ? (
          <div className="grid3">
            {shown.map(l => <Card key={l.id} l={l} saved={saved.includes(l.id)} toggle={() => toggle(l.id)} />)}
          </div>
        ) : (
          <p className="empty">No listings match those filters. Try a wider price range or a different location.</p>
        )}
        <p className="muted saved" aria-live="polite">
          {saved.length > 0 ? `You have saved ${saved.length} ${saved.length === 1 ? 'property' : 'properties'}.` : '\u00A0'}
        </p>
      </section>

      <section className="wrap comfort">
        <div>
          <h2>Comfort Is Our Top Priority For You</h2>
          <p className="muted">We guarantee that the products we sell will make our customers happy because we are very concerned about our consumer satisfaction</p>
        </div>
        <div className="stack">
          {[
            [BadgeDollarSign, 'Affordable Price', 'We provide the best for you. The price we offer accordance with the quality we provide'],
            [ShieldCheck, 'Clear Legality', 'Put your trust in us. We are a legal entity with official legality in the relevant government'],
            [Users, 'Experienced Agent', 'We always work with agents in their fields so that we can provide the best quality'],
          ].map(([I, t, d]: any) => (
            <div className="feature" key={t}>
              <span className="ico big"><I size={22} /></span>
              <div><h3>{t}</h3><p className="muted">{d}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <div className="head">
          <h2>Featured Categories</h2>
          <a className="more" href="#listings">Browse All Categories <ArrowRight size={14} /></a>
        </div>
        <div className="grid3">
          {[[Store, 'Studio'], [Building2, 'Apartment'], [Briefcase, 'Office']].map(([I, t]: any) => (
            <a className="row-card" href="#listings" key={t}>
              <span className="ico big"><I size={22} /></span>
              <div><h3>{t}</h3><p className="muted">100+ listings</p></div>
              <span className="view">View <ArrowUpRight size={13} /></span>
            </a>
          ))}
        </div>
      </section>

      <section className="wrap sec" id="cities">
        <div className="head">
          <h2>Explore Cities</h2>
          <a className="more" href="#cities">Browse All Cities <ArrowRight size={14} /></a>
        </div>
        <div className="grid3">
          {cities.map((c, i) => (
            <a className="row-card" href="#listings" key={c}>
              <span className="cityimg"><Photo n={i + 1} w={104} h={104} /></span>
              <div><h3>{c}</h3><p className="muted"><Building2 size={13} /> 100+ listings</p></div>
            </a>
          ))}
        </div>
      </section>

      <section className="wrap sec" id="agents">
        <div className="head">
          <h2>Meet Our Agents</h2>
          <a className="more" href="#agents">Browse All Agents <ArrowRight size={14} /></a>
        </div>
        <div className="grid3">
          {agents.map((a, i) => (
            <div className="row-card agent" key={a.name}>
              <div>
                <h3>{a.name}</h3>
                <p className="muted">{a.role}</p>
                <div className="socials">
                  {[Phone, Mail, Link2, Share2].map((I, k) => (
                    <a key={k} href="#agents" aria-label={`Contact ${a.name}`}><I size={11} /></a>
                  ))}
                </div>
              </div>
              <span className="avatar" style={{ background: ['#FCE4F0', '#EFE6FF'][i % 2] }}>{initials(a.name)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="reviews">
        <h2 className="center">Kind Words From Our Customers</h2>
        <div className="review" key={rev}>
          <div className="portrait" style={{ background: rev % 2 ? '#EFE6FF' : '#FCE4F0' }}>{initials(r.name)}</div>
          <blockquote>
            <div className="stars" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map(i => <Star key={i} size={16} fill="#F29CC6" stroke="none" />)}
            </div>
            <p>“{r.text}”</p>
            <footer><b>{r.name}</b><span className="muted">{r.role}</span></footer>
          </blockquote>
        </div>
        <div className="arrows">
          <button onClick={() => go(-1)} aria-label="Previous review"><ChevronLeft size={18} /></button>
          <button className="on" onClick={() => go(1)} aria-label="Next review"><ChevronRight size={18} /></button>
        </div>
      </section>

      <section className="wrap" id="newsletter">
        <div className="news">
          <h2>Subscribe To Our Newsletter</h2>
          <p>Join our newsletter to stay up to date on features and releases.</p>
          <div className="news-slot">
            {joined ? (
              <p className="thanks" role="status">Thanks, {email}. First listings land in your inbox this week.</p>
            ) : (
              <form onSubmit={e => { e.preventDefault(); if (email) setJoined(true) }}>
                <input type="email" required placeholder="Enter your email address" aria-label="Email address" value={email} onChange={e => setEmail(e.target.value)} />
                <button className="btn dark" type="submit">Subscribe</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="wrap foot">
        <div>
          <Logo />
          <p className="muted">We are creative people who provide the best way to you who want to have a new comfortable and suitable place to live.</p>
        </div>
        <div>
          <h4>Pages</h4>
          {['Home', 'Properties', 'Agents', 'About Us', 'Contact Us', 'Pricing', 'Blog', 'FAQ'].map(p => <a key={p} href="#top">{p}</a>)}
        </div>
        <div>
          <h4>Utility Pages</h4>
          {['Sign In', 'Sign Up', 'Reset Password', '404 Error Page', 'Licenses', 'Changelog'].map(p => <a key={p} href="#top">{p}</a>)}
        </div>
        <p className="copy muted">©2026 Homeward. A demo project, no real listings.</p>
      </footer>
    </div>
  )
}