import React, { useState, useEffect } from 'react';
import {
  Store, ChevronDown, Bell, ShoppingCart, MessageCircle, User, RotateCcw,
  BarChart2, Settings, HelpCircle, BookOpen, Eye, Zap, TrendingUp, TrendingDown,
  AlertTriangle, AlertCircle, Sparkles, ChevronRight, MapPin, Clock, Smartphone,
  Shield, CreditCard, CheckCircle, Layers
} from 'lucide-react';
import './index.css';

function App() {
  const [isAfter, setIsAfter] = useState(false);
  const [isActivating, setIsActivating] = useState(false);
  const [isActivated, setIsActivated] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleActivate = () => {
    setIsActivating(true);
    setTimeout(() => {
      setIsActivating(false);
      setIsActivated(true);
    }, 800);
  };

  return (
    <div className="app-shell">
      <div className="app-container">
        
        {/* TOP BAR */}
        <div className="top-bar">
          <div className="top-bar-left">
            <div className="logo-box space-grotesk">G</div>
            <div className="brand-name space-grotesk">GoKwik</div>
            <div className="top-bar-sep"></div>
            <div className="top-bar-title">Merchant Dashboard</div>
          </div>
          <div className="top-bar-right">
            <div className="brand-selector">
              <Store size={14} color="#4B5563"/>
              <span>Man Matters</span>
              <ChevronDown size={14} color="#9CA3AF"/>
            </div>
            <div className="bell-icon">
              <Bell size={20} color="#9CA3AF"/>
              <div className="bell-badge"></div>
            </div>
            <div className="avatar">MM</div>
          </div>
        </div>

        {/* MAIN LAYOUT */}
        <div className="main-layout">
          
          {/* SIDEBAR */}
          <div className="sidebar">
            <div className="nav-label">PRODUCTS</div>
            <div className="nav-item active">
              <ShoppingCart size={16}/> KwikCheckout
            </div>
            <div className="nav-item">
              <MessageCircle size={16}/> KwikEngage
            </div>
            <div className="nav-item">
              <User size={16}/> KwikPass
            </div>
            <div className="nav-item">
              <RotateCcw size={16}/> KwikReturn
            </div>
            <div className="nav-item">
              <BarChart2 size={16}/> Analytics
            </div>
            <div className="nav-item">
              <Settings size={16}/> Settings
            </div>
            <div className="nav-divider"></div>
            <div className="nav-label">ACCOUNT</div>
            <div className="nav-item">
              <HelpCircle size={16}/> Support
            </div>
            <div className="nav-item">
              <BookOpen size={16}/> Docs
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="content-area">
            {/* TOGGLE */}
            <div className="toggle-container">
              <button 
                className={`toggle-btn ${!isAfter ? 'active' : ''}`}
                onClick={() => setIsAfter(false)}
              >
                <Eye size={15}/> Current Dashboard — No Intelligence Layer
              </button>
              <button 
                className={`toggle-btn ${isAfter ? 'active' : ''}`}
                onClick={() => setIsAfter(true)}
              >
                <Zap size={15}/> Proposed Dashboard — Cross-Product Intelligence
              </button>
            </div>

            {/* KPI ROW - ALWAYS VISIBLE */}
            <div className="kpi-row">
              <div className="kpi-card">
                <div className="kpi-label">Checkout Conversion</div>
                <div className="kpi-value space-grotesk">3.2%</div>
                <div className="kpi-change positive">
                  <TrendingUp size={14} color="#00B27A"/> +0.4% vs last month
                </div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">COD Share</div>
                <div className="kpi-value space-grotesk">44%</div>
                <div className="kpi-change negative">
                  <TrendingDown size={14} color="#EF4444"/> -2% vs last month
                </div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">RTO Rate</div>
                <div className="kpi-value space-grotesk">18.3%</div>
                <div className="kpi-change warning">
                  <AlertTriangle size={14} color="#F59E0B"/> High — industry avg 12%
                </div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">GMV This Month</div>
                <div className="kpi-value space-grotesk">₹42.8L</div>
                <div className="kpi-change positive">
                  <TrendingUp size={14} color="#00B27A"/> +12% vs last month
                </div>
              </div>
            </div>

            {/* DYNAMIC CONTENT */}
            <div style={{ position: 'relative' }}>
              
              {/* BEFORE STATE */}
              <div className={`fade-content ${isAfter ? 'fade-out' : 'fade-in'}`}>
                <div className="dashboard-grid-2">
                  {/* Left: Funnel */}
                  <div className="dash-card">
                    <div className="section-label">CHECKOUT FUNNEL — LAST 30 DAYS</div>
                    
                    <div className="funnel-row">
                      <div className="funnel-header">
                        <span className="funnel-label">Sessions</span>
                        <span className="funnel-num">24,800</span>
                      </div>
                      <div className="funnel-bar-bg">
                        <div className="funnel-bar-fill" style={{ width: (!isAfter && mounted) ? '100%' : '0%', transitionDelay: '0ms' }}></div>
                      </div>
                    </div>
                    
                    <div className="funnel-row">
                      <div className="funnel-header">
                        <span className="funnel-label">Product View</span>
                        <span className="funnel-num">18,400 (74%)</span>
                      </div>
                      <div className="funnel-bar-bg">
                        <div className="funnel-bar-fill" style={{ width: (!isAfter && mounted) ? '74%' : '0%', transitionDelay: '100ms' }}></div>
                      </div>
                    </div>
                    
                    <div className="funnel-row">
                      <div className="funnel-header">
                        <span className="funnel-label">Cart Add</span>
                        <span className="funnel-num">11,200 (45%)</span>
                      </div>
                      <div className="funnel-bar-bg">
                        <div className="funnel-bar-fill" style={{ width: (!isAfter && mounted) ? '45%' : '0%', transitionDelay: '200ms' }}></div>
                      </div>
                    </div>
                    
                    <div className="funnel-row">
                      <div className="funnel-header">
                        <span className="funnel-label">Checkout</span>
                        <span className="funnel-num">7,920 (32%)</span>
                      </div>
                      <div className="funnel-bar-bg">
                        <div className="funnel-bar-fill" style={{ width: (!isAfter && mounted) ? '32%' : '0%', transitionDelay: '300ms' }}></div>
                      </div>
                    </div>
                    
                    <div className="funnel-row">
                      <div className="funnel-header">
                        <span className="funnel-label">Order Placed</span>
                        <span className="funnel-num">3,200 (3.2%)</span>
                      </div>
                      <div className="funnel-bar-bg">
                        <div className="funnel-bar-fill" style={{ width: (!isAfter && mounted) ? '3.2%' : '0%', transitionDelay: '400ms' }}></div>
                      </div>
                    </div>
                  </div>

                  {/* Right: COD Analysis */}
                  <div className="dash-card">
                    <div className="section-label">COD VS PREPAID SPLIT</div>
                    <div className="donut-container">
                      <div className="donut">
                        <div className="donut-inner space-grotesk">₹42.8L GMV</div>
                      </div>
                      <div className="donut-legend">
                        <div className="legend-row">
                          <div className="legend-label">
                            <div className="legend-dot" style={{background: 'var(--amber)'}}></div>
                            COD
                          </div>
                          <div className="legend-val">44%</div>
                        </div>
                        <div className="legend-row">
                          <div className="legend-label">
                            <div className="legend-dot" style={{background: 'var(--go-green)'}}></div>
                            Prepaid
                          </div>
                          <div className="legend-val">56%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="dash-card active-products-card" style={{ marginBottom: '24px' }}>
                  <div className="section-label" style={{ marginBottom: '12px' }}>ACTIVE GOKWIK PRODUCTS</div>
                  <div className="product-pills">
                    <div className="pill active">
                      <ShoppingCart size={13}/> KwikCheckout
                    </div>
                    <div className="pill inactive">
                      KwikEngage <span style={{fontSize:'10px', marginLeft:'4px'}}>Not Active</span>
                    </div>
                    <div className="pill inactive">
                      KwikPass <span style={{fontSize:'10px', marginLeft:'4px'}}>Not Active</span>
                    </div>
                  </div>
                </div>

                <div className="error-banner">
                  <AlertCircle size={14} color="#EF4444"/>
                  Current Dashboard — Products are siloed. Cross-product value is invisible. Expansion happens on a sales call, not a data moment.
                </div>
              </div>

              {/* AFTER STATE */}
              {isAfter && (
                <div className="fade-content fade-in">
                  
                  {/* Intel Banner */}
                  <div className="intel-banner">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'white', fontSize: '15px', fontWeight: '600' }}>
                        <Sparkles size={20} color="white"/> GoKwik Intelligence — 3 cross-product insights from your data
                      </div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.75)' }}>
                        Based on your last 30 days of checkout, COD, and engagement data
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                      View All Insights <ChevronRight size={14}/>
                    </div>
                  </div>

                  {/* Intel Cards */}
                  <div className="intel-cards">
                    {/* Card 1 */}
                    <div className={`intel-card card-1 ${isActivated ? 'activated' : ''}`} style={{ borderLeft: '4px solid var(--go-green)' }}>
                      <div className="intel-header">
                        <div>
                          <div className="intel-badge badge-green">
                            <Zap size={11}/> HIGH IMPACT OPPORTUNITY
                          </div>
                          <div className="intel-heading">34% of your Tier 2 checkouts are abandoning at payment</div>
                        </div>
                        <div className="intel-right-stat">
                          <div className="stat-label">Estimated GMV Recovery</div>
                          <div className="stat-val space-grotesk" style={{ color: 'var(--go-green)' }}>₹6.2L/month</div>
                        </div>
                      </div>

                      <div className="intel-body">
                        <div className="intel-col">
                          <div className="section-label">WHAT YOUR DATA SHOWS</div>
                          <div className="insight-row">
                            <MapPin size={14} color="#F59E0B" style={{flexShrink:0}}/> 
                            <div>Tier 2 abandonment rate: 61% vs 42% in Tier 1</div>
                          </div>
                          <div className="insight-row">
                            <Clock size={14} color="#F59E0B" style={{flexShrink:0}}/> 
                            <div>Peak abandonment: 8PM-11PM — high intent window</div>
                          </div>
                          <div className="insight-row">
                            <Smartphone size={14} color="#F59E0B" style={{flexShrink:0}}/> 
                            <div>78% of abandoners are on Android, WhatsApp active</div>
                          </div>
                        </div>
                        <div className="intel-col">
                          <div className="section-label">HOW KWIKENGAGE FIXES THIS</div>
                          <div className="insight-row">
                            <MessageCircle size={14} color="#00B27A" style={{flexShrink:0}}/> 
                            <div>WhatsApp recovery sent within 10 mins of abandonment</div>
                          </div>
                          <div className="insight-row">
                            <BarChart2 size={14} color="#00B27A" style={{flexShrink:0}}/> 
                            <div>18% average recovery rate for similar fashion brands</div>
                          </div>
                          <div className="insight-row">
                            <TrendingUp size={14} color="#00B27A" style={{flexShrink:0}}/> 
                            <div>₹6.2L/month estimated GMV recovery at current volume</div>
                          </div>
                        </div>
                      </div>

                      <div className="comp-bar-container">
                        <div className="section-label" style={{marginBottom:'8px', fontSize:'11px', color:'var(--grey-body)'}}>Brands using KwikCheckout + KwikEngage together vs KwikCheckout alone</div>
                        <div className="comp-row">
                          <div className="comp-label">Your current conversion: 3.2%</div>
                          <div className="comp-bar-wrapper">
                            <div className="comp-bar grey" style={{ width: '3.2%' }}></div>
                          </div>
                        </div>
                        <div className="comp-row">
                          <div className="comp-label">Projected with KwikEngage: 5.8%</div>
                          <div className="comp-bar-wrapper">
                            <div className="comp-bar green" style={{ width: isAfter ? '5.8%' : '3.2%' }}></div>
                          </div>
                        </div>
                      </div>

                      <div className="cta-row">
                        {isActivated ? (
                          <div className="btn" style={{ background: 'var(--go-green-light)', color: 'var(--go-green-dark)', pointerEvents: 'none' }}>
                            ✓ KwikEngage Activated — Your team will be in touch within 2 hours
                          </div>
                        ) : (
                          <button className="btn btn-primary" onClick={handleActivate} style={{ width: '170px' }}>
                            {isActivating ? <div className="loader"></div> : 'Activate KwikEngage'}
                          </button>
                        )}
                        {!isActivated && <button className="btn btn-ghost">See how it works</button>}
                      </div>
                    </div>

                    {/* Card 2 */}
                    <div className="intel-card" style={{ borderLeft: '4px solid var(--purple)' }}>
                      <div className="intel-header">
                        <div>
                          <div className="intel-badge badge-purple">
                            <Shield size={11}/> COD FRAUD SIGNAL
                          </div>
                          <div className="intel-heading">18.3% RTO rate — 6.3% above category average for your segment</div>
                        </div>
                        <div className="intel-right-stat">
                          <div className="stat-label">Estimated RTO Cost</div>
                          <div className="stat-val space-grotesk" style={{ color: 'var(--purple)' }}>₹7.8L/month</div>
                        </div>
                      </div>

                      <div className="intel-body" style={{ marginBottom: '16px' }}>
                        <div className="intel-col">
                          <div className="section-label">WHAT YOUR DATA SHOWS</div>
                          <div className="insight-row">
                            <AlertTriangle size={14} color="#F59E0B" style={{flexShrink:0}}/> 
                            <div>3 PIN codes driving 41% of all RTOs</div>
                          </div>
                          <div className="insight-row">
                            <User size={14} color="#F59E0B" style={{flexShrink:0}}/> 
                            <div>67% of high-RTO orders are first-time buyers</div>
                          </div>
                          <div className="insight-row">
                            <CreditCard size={14} color="#F59E0B" style={{flexShrink:0}}/> 
                            <div>COD orders from new buyers: 82% of RTOs</div>
                          </div>
                        </div>
                        <div className="intel-col">
                          <div className="section-label">HOW KWIKPASS FIXES THIS</div>
                          <div className="insight-row">
                            <CheckCircle size={14} color="#7C3AED" style={{flexShrink:0}}/> 
                            <div>Buyer identity scoring across GoKwik network — 45L+ profiles</div>
                          </div>
                          <div className="insight-row">
                            <CheckCircle size={14} color="#7C3AED" style={{flexShrink:0}}/> 
                            <div>First-time buyers with low trust score → nudged to prepaid</div>
                          </div>
                          <div className="insight-row">
                            <CheckCircle size={14} color="#7C3AED" style={{flexShrink:0}}/> 
                            <div>Similar brands: 35% RTO reduction in 60 days</div>
                          </div>
                        </div>
                      </div>

                      <div className="cta-row">
                        <button className="btn btn-primary-purple">Activate KwikPass</button>
                        <button className="btn btn-ghost">View RTO report</button>
                      </div>
                    </div>

                    {/* Card 3 */}
                    <div className="intel-card" style={{ borderLeft: '4px solid var(--amber)' }}>
                      <div className="intel-header">
                        <div>
                          <div className="intel-badge badge-amber">
                            <Layers size={11}/> BUNDLE INSIGHT
                          </div>
                          <div className="intel-heading">Brands using 3+ GoKwik products grow GMV 2.3x faster</div>
                        </div>
                      </div>

                      <div style={{ marginTop: '16px', fontSize: '14px', color: 'var(--charcoal)', fontWeight: '500' }}>
                        Man Matters is currently using 1 of 4 GoKwik products
                      </div>

                      <div className="journey">
                        <div className="j-step">
                          <div className="j-icon active"><ShoppingCart size={16}/></div>
                          <div className="j-label">KwikCheckout</div>
                          <div className="j-sub">Active</div>
                        </div>
                        <div className="j-conn"></div>
                        <div className="j-step">
                          <div className="j-icon inactive"><MessageCircle size={16}/></div>
                          <div className="j-label">KwikEngage</div>
                          <div className="j-sub">Not Active</div>
                        </div>
                        <div className="j-conn" style={{borderTop:'2px dashed var(--grey-border)', background:'transparent', height:'0'}}></div>
                        <div className="j-step">
                          <div className="j-icon inactive" style={{animationDelay:'150ms'}}><User size={16}/></div>
                          <div className="j-label">KwikPass</div>
                          <div className="j-sub">Not Active</div>
                        </div>
                        <div className="j-conn" style={{borderTop:'2px dashed var(--grey-border)', background:'transparent', height:'0'}}></div>
                        <div className="j-step">
                          <div className="j-icon inactive" style={{animationDelay:'300ms'}}><RotateCcw size={16}/></div>
                          <div className="j-label">KwikReturn</div>
                          <div className="j-sub">Not Active</div>
                        </div>
                      </div>

                      <div style={{ fontSize: '13px', color: 'var(--grey-body)', marginBottom: '12px' }}>
                        Brands at your GMV level (₹40-50L/month) that use 3+ products average ₹1.2Cr/month GMV
                      </div>

                      <div className="comp-bar-container" style={{ marginBottom: '16px', marginTop: 0 }}>
                        <div className="comp-row">
                          <div className="comp-label">Your current trajectory: ₹8.5Cr/year</div>
                          <div className="comp-bar-wrapper">
                            <div className="comp-bar grey" style={{ width: '40%' }}></div>
                          </div>
                        </div>
                        <div className="comp-row">
                          <div className="comp-label">3-product trajectory: ₹14.4Cr/year</div>
                          <div className="comp-bar-wrapper">
                            <div className="comp-bar green" style={{ width: isAfter ? '80%' : '40%' }}></div>
                          </div>
                        </div>
                      </div>

                      <div className="cta-row">
                        <button className="btn btn-amber-outline">See the full product roadmap</button>
                      </div>
                    </div>
                  </div>

                  {/* Benchmark Card */}
                  <div className="dash-card benchmark-card" style={{ marginBottom: '120px' }}>
                    <div className="section-label">HOW MAN MATTERS COMPARES TO SIMILAR BRANDS ON GOKWIK</div>
                    <table className="table">
                      <thead>
                        <tr>
                          <th className="th">Metric</th>
                          <th className="th">Man Matters</th>
                          <th className="th">Category Avg</th>
                          <th className="th">Top 10% Brands</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="tr">
                          <td className="td">Checkout Conversion</td>
                          <td className="td text-amber">3.2%</td>
                          <td className="td">3.8%</td>
                          <td className="td text-green">5.9%</td>
                        </tr>
                        <tr className="tr">
                          <td className="td">COD Share</td>
                          <td className="td text-amber">44%</td>
                          <td className="td">38%</td>
                          <td className="td text-green">22%</td>
                        </tr>
                        <tr className="tr">
                          <td className="td">RTO Rate</td>
                          <td className="td text-red">18.3%</td>
                          <td className="td">14.1%</td>
                          <td className="td text-green">8.2%</td>
                        </tr>
                        <tr className="tr">
                          <td className="td">Products Active</td>
                          <td className="td text-red">1</td>
                          <td className="td">2.3</td>
                          <td className="td text-green">3.8</td>
                        </tr>
                      </tbody>
                    </table>
                    <div style={{ fontSize: '11px', color: 'var(--grey-meta)', marginTop: '12px' }}>
                      Benchmarks based on GoKwik network data across 10,000+ brands in fashion & personal care. Updated monthly.
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Impact Summary Bar */}
      {isAfter && (
        <div className="impact-bar">
          <div>
            <div style={{ fontSize: '14px', color: 'var(--grey-body)', fontWeight: '500' }}>
              Total estimated GMV opportunity from cross-product activation
            </div>
            <div style={{ fontSize: '11px', color: 'var(--grey-meta)', fontStyle: 'italic', marginTop: '4px' }}>
              Estimates based on GoKwik network benchmarks for similar category and GMV tier brands. Directional only.
            </div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ display: 'flex', gap: '12px' }}>
              <div className="intel-badge badge-green" style={{ padding: '6px 12px' }}>3 insights detected</div>
              <div className="intel-badge badge-amber" style={{ padding: '6px 12px' }}>1 of 4 products active</div>
            </div>
            <div className="space-grotesk" style={{ fontSize: '24px', fontWeight: '800', color: 'var(--go-green)' }}>
              ₹14L/month
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
