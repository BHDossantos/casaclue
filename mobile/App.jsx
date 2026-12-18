import 'react-native-url-polyfill/auto';
import React, { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { analyze } from './model.generated';

const blankSubject = { ask:'', area:'', propertyId:'', source:'' };
const defaultTerms = { renovation:'0', discount:'8', cap:'' };
const blankComparable = key => ({ key, propertyId:'', source:'', price:'', area:'', date:'', kind:'asking' });
const numeric = value => value.trim() ? Number(value.trim().replace(',', '.')) : null;
const euro = n => new Intl.NumberFormat('en-IE', {style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n);
const subjectFields = [['ask','Asking price (€)','decimal'],['area','Usable area (m²)','decimal'],['propertyId','Property or unit ID','text'],['source','Subject link (HTTPS)','url']];
const evidenceFields = [['propertyId','Property or unit ID','text'],['source','Evidence link (HTTPS)','url'],['price','Comparable price (€)','decimal'],['area','Comparable usable area (m²)','decimal'],['date','Evidence date (YYYY-MM-DD)','text']];
const termFields = [['renovation','Renovation adjustment (€)','decimal'],['discount','Opening discount (%)','decimal'],['cap','Purchase cap (€), optional','decimal']];
function Field({label,value,onChangeText,inputMode,maxLength=160}) {
  return <View style={s.field}><Text style={s.label}>{label}</Text><TextInput style={s.input} accessibilityLabel={label} value={value}
    onChangeText={onChangeText} inputMode={inputMode} autoCapitalize="none" autoCorrect={false} maxLength={maxLength}/></View>;
}
function Button({label,action,selected,disabled=false}) {
  return <Pressable onPress={action} disabled={disabled} accessibilityRole="button"
    accessibilityState={{ disabled, ...(selected === undefined ? {} : { selected }) }} style={[s.button, selected && s.selected, disabled && s.disabled]}>
    <Text style={s.buttonText}>{label}</Text></Pressable>;
}
function Workbench(){
  const serial=useRef(1);
  const [subject,setSubject]=useState(blankSubject);
  const [terms,setTerms]=useState(defaultTerms);
  const [comparables,setComparables]=useState([blankComparable(1)]);
  const [demo,setDemo]=useState(false);
  const add=()=>{ const key=++serial.current; setComparables(current=>current.length>=30?current:[...current,blankComparable(key)]); };
  const setComp=(key,field,value)=>setComparables(current=>current.map(row=>row.key===key?{...row,[field]:value}:row));
  const clear=()=>{setSubject(blankSubject);setTerms(defaultTerms);setComparables([blankComparable(++serial.current)]);setDemo(false);};
  const example=()=>{
    setSubject({ask:'520000',area:'92',propertyId:'demo-01',source:'https://example.com/casaclue/subject'});
    setTerms({renovation:'25000',discount:'8',cap:'475000'});
    const values=[['demo-02','closed','465000','90',122],['demo-03','closed','490000','94',86],['demo-04','closed','500000','95',55],['demo-05','asking','535000','96',20]];
    setComparables(values.map(([propertyId,kind,price,area,days])=>({key:++serial.current,propertyId,kind,price,area,source:'https://example.com/casaclue/'+propertyId,date:new Date(Date.now()-days*86400000).toISOString().slice(0,10)})));
    setDemo(true);
  };
  const result=analyze({subject:{...subject,ask:numeric(subject.ask),area:numeric(subject.area)},assumptions:{renovation:numeric(terms.renovation),discount:numeric(terms.discount),cap:numeric(terms.cap)},
    comps:comparables.map(row=>({...row,price:numeric(row.price),area:numeric(row.area)}))});
  const formFields=(fields,values,change)=>fields.map(([name,label,inputMode])=><Field key={name} label={label} value={values[name]} onChangeText={v=>change(name,v)} inputMode={inputMode} maxLength={name==='source'?800:name==='date'?10:160}/>);
  const userStarted=[...Object.values(subject),...comparables.flatMap(row=>[row.propertyId,row.source,row.price,row.area,row.date])].some(Boolean)||Object.keys(defaultTerms).some(k=>terms[k]!==defaultTerms[k]);
  return <SafeAreaView style={s.safe}><ScrollView contentContainerStyle={s.body} keyboardShouldPersistTaps="handled">
    <Text accessibilityRole="header" style={s.heading}>CasaClue</Text>
    <Text style={s.text}>Compare property prices and model an opening amount. All inputs stay in memory on this device. No account or offer is submitted.</Text>
    <View style={s.actions}><Button label="Load fictional example" action={example} disabled={userStarted}/><Button label="Clear inputs" action={clear}/></View>
    {demo && <Text accessibilityLiveRegion="polite" style={s.notice}>Fictional example. These figures are not for a real offer.</Text>}
    <View style={s.card}><Text accessibilityRole="header" style={s.title}>Subject property</Text>{formFields(subjectFields,subject,(key,value)=>setSubject(prev=>({...prev,[key]:value})))}</View>
    <View style={s.card}><Text accessibilityRole="header" style={s.title}>Comparable properties</Text><Text style={s.text}>Use distinct units and property-level sources in the same market. Only eligible closed sales count toward an opening amount.</Text>
    {comparables.map((row,i)=><View key={row.key} style={s.comparable}>
      <Text accessibilityRole="header" style={s.label}>Comparable {i+1}</Text>
      <View style={s.actions}><Button label="Asking price" selected={row.kind==='asking'} action={()=>setComp(row.key,'kind','asking')}/><Button label="Closed sale" selected={row.kind==='closed'} action={()=>setComp(row.key,'kind','closed')}/></View>
      {formFields(evidenceFields,row,(key,value)=>setComp(row.key,key,value))}
      <Text style={s.text}>{result.rows[i].eligible?'Included · '+euro(result.rows[i].price/result.rows[i].area)+' / m²':'Excluded · '+result.rows[i].reason}</Text>
      <Button label={'Remove comparable '+(i+1)} action={()=>setComparables(current=>current.filter(item=>item.key!==row.key))}/>
    </View>)}
    <Button label="Add comparable" action={add} disabled={comparables.length>=30}/></View>
    <View style={s.card}><Text accessibilityRole="header" style={s.title}>Model assumptions</Text>{formFields(termFields,terms,(key,value)=>setTerms(prev=>({...prev,[key]:value})))}</View>
    <View style={s.card}><Text accessibilityRole="header" style={s.title}>Scenario result</Text>
      <Text style={s.text}>Closed sales: {result.closed ? euro(result.closed.median)+' / m² · '+result.closed.count+' eligible' : 'None eligible'}</Text>
      <Text style={s.text}>Asking prices: {result.asking ? euro(result.asking.median)+' / m² · '+result.asking.count+' eligible' : 'None eligible'}</Text>
      <Text accessibilityLiveRegion="polite" style={s.title}>{result.offer ? 'Modeled opening amount: '+euro(result.offer.opening) : 'No modeled opening amount'}</Text>
      <Text style={s.text}>{result.offer?'Scenario ceiling '+euro(result.offer.ceiling)+' · Not submitted':result.block}</Text>
      <Text style={s.text}>This scenario is not an appraisal. Evidence is not fetched or verified. Taxes, fees and financing are not included.</Text></View>
    </ScrollView></SafeAreaView>;
}
export default function App(){return <SafeAreaProvider><Workbench/></SafeAreaProvider>;}
const s=StyleSheet.create({safe:{flex:1,backgroundColor:'#eef4f1'},body:{padding:18,gap:12},heading:{fontSize:34,fontWeight:'800',color:'#12392e'},title:{fontSize:21,fontWeight:'700',color:'#12392e'},text:{fontSize:16,color:'#263b33',lineHeight:23},card:{padding:16,borderRadius:12,backgroundColor:'#fff',gap:10},field:{gap:5},label:{fontSize:16,fontWeight:'600',color:'#172f27'},input:{padding:10,borderWidth:1,borderRadius:7,borderColor:'#637e72',minHeight:48,color:'#142b22',backgroundColor:'#fff'},comparable:{padding:12,borderRadius:8,backgroundColor:'#edf5f0',gap:8},button:{padding:10,minHeight:44,borderRadius:8,backgroundColor:'#d9ece3',justifyContent:'center',alignSelf:'flex-start'},selected:{backgroundColor:'#acd9c3',borderWidth:1,borderColor:'#286145'},disabled:{opacity:.5},buttonText:{color:'#173f2d',fontWeight:'700'},actions:{flexDirection:'row',flexWrap:'wrap',gap:8},notice:{padding:10,backgroundColor:'#fff1cd',color:'#442e05'}});
