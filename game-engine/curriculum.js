export async function loadCurriculum(){const response=await fetch(new URL('../curriculum/curriculum.json',import.meta.url));if(!response.ok)throw new Error('Curriculum unavailable: '+response.status);const data=await response.json();if(data.schema_version!=='1.0.0'||!Array.isArray(data.themes))throw new Error('Unsupported curriculum schema');return data;}
export function getTheme(data,themeId){return data.themes.find(t=>t.theme_id===themeId)??null;}
export function getGradeThemes(data,grade){return data.themes.filter(t=>t.grade===Number(grade)).sort((a,b)=>a.theme_number-b.theme_number);}
