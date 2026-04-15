import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Plus, Bell, Trash2, CheckCircle, XCircle } from 'lucide-react';
import './RulesPage.css';

const RulesPage = () => {
    const [rules, setRules] = useState([]);
    const [assets, setAssets] = useState([]);
    const [showNewRule, setShowNewRule] = useState(false);
    const [newRule, setNewRule] = useState({
        name: '',
        assetId: '',
        parameter: 'temperature',
        operator: '>',
        threshold: 30
    });

    useEffect(() => {
        const fetchData = async () => {
            const [rulesRes, assetsRes] = await Promise.all([
                axios.get('http://localhost:5000/api/rules'),
                axios.get('http://localhost:5000/api/assets')
            ]);
            setRules(rulesRes.data);
            setAssets(assetsRes.data);
            if (assetsRes.data.length > 0) {
                setNewRule(prev => ({ ...prev, assetId: assetsRes.data[0].assetId }));
            }
        };
        fetchData();
    }, []);

    const handleCreateRule = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/rules', newRule);
            setRules([...rules, res.data]);
            setShowNewRule(false);
        } catch (err) {
            console.error('Error creating rule:', err);
        }
    };

    return (
        <div className="rules-page">
            <div className="rules-header">
                <h2>Automation Rules</h2>
                <button className="add-rule-btn" onClick={() => setShowNewRule(true)}>
                    <Plus size={18} /> New Rule
                </button>
            </div>

            {showNewRule && (
                <div className="rule-form-overlay">
                    <div className="rule-form glass">
                        <h3>Create New Rule</h3>
                        <form onSubmit={handleCreateRule}>
                            <div className="form-group">
                                <label>Rule Name</label>
                                <input type="text" required value={newRule.name} onChange={e => setNewRule({...newRule, name: e.target.value})} />
                            </div>
                            <div className="form-group">
                                <label>Target Asset</label>
                                <select value={newRule.assetId} onChange={e => setNewRule({...newRule, assetId: e.target.value})}>
                                    {assets.map(a => <option key={a.assetId} value={a.assetId}>{a.name}</option>)}
                                </select>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Parameter</label>
                                    <select value={newRule.parameter} onChange={e => setNewRule({...newRule, parameter: e.target.value})}>
                                        <option value="temperature">Temperature</option>
                                        <option value="pressure">Pressure</option>
                                        <option value="energy">Energy</option>
                                        <option value="water">Water</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Operator</label>
                                    <select value={newRule.operator} onChange={e => setNewRule({...newRule, operator: e.target.value})}>
                                        <option value=">">&gt;</option>
                                        <option value="<">&lt;</option>
                                        <option value="==">==</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Threshold</label>
                                    <input type="number" value={newRule.threshold} onChange={e => setNewRule({...newRule, threshold: e.target.value})} />
                                </div>
                            </div>
                            <div className="form-actions">
                                <button type="button" className="cancel-btn" onClick={() => setShowNewRule(false)}>Cancel</button>
                                <button type="submit" className="submit-btn">Create Rule</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="rules-list">
                {rules.map(rule => (
                    <div key={rule._id} className="rule-item card">
                        <div className="rule-info">
                            <div className="rule-icon-box">
                                <Bell size={20} color="#d29922" />
                            </div>
                            <div>
                                <h4>{rule.name}</h4>
                                <p>If {rule.parameter} {rule.operator} {rule.threshold} for {assets.find(a => a.assetId === rule.assetId)?.name || rule.assetId}</p>
                            </div>
                        </div>
                        <div className="rule-actions">
                            <span className={`rule-status ${rule.active ? 'active' : 'inactive'}`}>
                                {rule.active ? <CheckCircle size={16} /> : <XCircle size={16} />}
                                {rule.active ? 'Active' : 'Disabled'}
                            </span>
                            <button className="delete-rule-btn">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RulesPage;
