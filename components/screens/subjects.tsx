
"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Lock, Star, BookOpen, MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { useTranslation } from "@/hooks/use-translation"
import { useEffect, useState } from "react"

interface SubjectsProps {
  user: any
  onNavigate: (screen: string) => void
  quizID : (screen :string)=>void
}

export function Subjects({ user , onNavigate ,quizID }: SubjectsProps) {
  const { t } = useTranslation()
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  const [SubjectProgress,setSubjectProgress] = useState({"M_Q" : 0,"S_Q" :  0,"E_Q" : 0});
  const [topicsSubject, setTopicsSubject] = useState<string | null>(null)
  const [pdfGroups, setPdfGroups] = useState<any[]>([])
  const [pdfLoading, setPdfLoading] = useState(false)
  const [pdfError, setPdfError] = useState<string | null>(null)
  const [videoModalOpen, setVideoModalOpen] = useState(false)
  const [videoSubject, setVideoSubject] = useState<string | null>(null)
  const [videoLikes, setVideoLikes] = useState<Record<string, Record<number, number>>>({})

  const subjectVideoLinks: Record<string, Record<number, string>> = {
    // Science uses EVS for classes 1-5, then Science for 6-10
    science: {
      1: 'https://youtube.com/playlist?list=PLVLoWQFkZbhWuj7L8aJhjmt967YdzewFc&si=I_byJWlPV7zhP1VM',
      2: 'https://youtube.com/playlist?list=PLVLoWQFkZbhWc8MTj3ij7kvByNXxUc6S8&si=dMntCRvPAtGvospY',
      3: 'https://youtube.com/playlist?list=PLVLoWQFkZbhVpVUD19Z3oHZSB5hL0UnCb&si=zO16T0XH_bTkGu-T',
      4: 'https://youtube.com/playlist?list=PLVLoWQFkZbhU2qt1ZKl-rlhmmumH2_rEn&si=AsA4eOUJ664H4ljW',
      5: 'https://youtube.com/playlist?list=PLVLoWQFkZbhVxyA3K-Ru0kuVTqhgqOJmO&si=695otbUVyx55X393',
      6: 'https://youtube.com/playlist?list=PLVLoWQFkZbhX0al4r0kMB03thG0YJU4ER&si=-0dzcSvZziVTrkt2',
      7: 'https://youtube.com/playlist?list=PLVLoWQFkZbhV8K8NiJrFoMSwa_34UDMdg&si=okLmpaAPXLdTvY9X',
      8: 'https://youtube.com/playlist?list=PLVLoWQFkZbhUgNkSyuuyuE1ex8CiDhffJ&si=liFcJmcyXbbB3YSr',
      9: 'https://youtube.com/playlist?list=PLVLoWQFkZbhUgNkSyuuyuE1ex8CiDhffJ&si=liFcJmcyXbbB3YSr',
      10: 'https://youtube.com/playlist?list=PLVLoWQFkZbhUsgGOhJ4d0x5Ya9dT_W-7A&si=DO46gcwlnu8BUGBt',
    },
    // Mathematics 1-10
    math: {
      1: 'https://youtube.com/playlist?list=PLVLoWQFkZbhUpzMZX2GiMkDYz7eu4EBq8&si=Ch5OFCMcp0g38owC',
      2: 'https://youtube.com/playlist?list=PLVLoWQFkZbhUt-UOLdvVZSszEPuEuokfZ&si=5P_GqZ0e6Q9Jm1sx',
      3: 'https://youtube.com/playlist?list=PLW6ZJtqCeoWt7QfNyL8Sfq-S7jnARWsxr&si=2pQyxZ6dbpFkkH1P',
      4: 'https://youtube.com/playlist?list=PLVLoWQFkZbhUts3U1vDht4FUDfzpkiM6q&si=qajDE87vnSPSrI0K',
      5: 'https://youtube.com/playlist?list=PLVLoWQFkZbhVUMz2O9n_V22DDjr5qp91f&si=z6rjcq8uhO4Q3HTl',
      6: 'https://youtube.com/playlist?list=PLVLoWQFkZbhUUvQSbqz-koqPObo42sxT_&si=MOjooni35FPUm5P4',
      7: 'https://youtube.com/playlist?list=PLVLoWQFkZbhXqqcblEMMwhyBpHN6XFXXI&si=YRMZoNPpOrtWHwVQ',
      8: 'https://youtube.com/playlist?list=PLVLoWQFkZbhXayI1aAuaXvzThVzesEbB2&si=g2xWPG9W_JBUGGBz',
      9: 'https://youtube.com/playlist?list=PLVLoWQFkZbhWcuTEpX04Be5CmPqGwrjxR&si=QczYG00YGfeN3VRB',
      10: 'https://youtube.com/playlist?list=PLVLoWQFkZbhWWrcBpiObFgt4srjavj-Gz&si=dRJuMBfxExk_FHJw',
    },
    // English 1-10
    english: {
      1: 'https://youtube.com/playlist?list=PLVLoWQFkZbhUgWG86tMtoodU40io7KFWZ&si=c10RW2orcK-B1qAs',
      2: 'https://youtube.com/playlist?list=PLVLoWQFkZbhVj6JCznIZYacHFo_wBbN8k&si=E1H8uaoQJ2h0HwFb',
      3: 'https://youtube.com/playlist?list=PLVLoWQFkZbhUOcLup5beQn87lUyPKz67F&si=goIrBXYUl0IK-dWw',
      4: 'https://youtube.com/playlist?list=PLPtJ0BevQOn53ruyaTlV4xDsDPNPt-UyX&si=i9sMsAn_M7q5l6Lo',
      5: 'https://youtube.com/playlist?list=PLVLoWQFkZbhUOY_a1-hgpQFc22MZ8Qqo1&si=L7fO766V1QackpCD',
      6: 'https://youtube.com/playlist?list=PLVLoWQFkZbhXZR7XTj50m_D3xDjKjx2Ky&si=r8ikb8Lz6-sDU6qP',
      7: 'https://youtube.com/playlist?list=PLVLoWQFkZbhUtRZO4cuJyDKv3VQogNVgZ&si=wErJwaAtAylFyapL',
      8: 'https://youtube.com/playlist?list=PLVLoWQFkZbhWWdPx33Fo55ivvR1K-NyDS&si=Oes9fP-OxcHhdaH-',
      9: 'https://youtube.com/playlist?list=PLVLoWQFkZbhWvnzQBSVOj14dJlH6YeoQc&si=j3CZiob5X0AIhto0',
      10: 'https://youtube.com/playlist?list=PLVLoWQFkZbhVGeoo-eZSYwbd-zHpjxKSu&si=X5hug_ns_kS21ALA',
    },
    // Hindi 1-10
    hindi: {
      1: 'https://youtube.com/playlist?list=PLVLoWQFkZbhU6prff2aiSLBNq94zl6NOS&si=nx2O2R-fPnW1rCre',
      2: 'https://youtube.com/playlist?list=PLVLoWQFkZbhUONcyMQCIcZXlyTvq07Z_5&si=MhCJb0x6X5hcnhBK',
      3: 'https://youtube.com/playlist?list=PLVLoWQFkZbhWvvgn6OUo2Aa1U0kseNN9l&si=ssx6GplpDGVUh7VH',
      4: 'https://youtube.com/playlist?list=PLVLoWQFkZbhVUqGmD0KcynhMmVBby1Yiz&si=q8f2vA4OxcjmyZNy',
      5: 'https://youtube.com/playlist?list=PLVLoWQFkZbhXum5pD97IJOVSSFzNRLPax&si=Ch0y8aFEFpfeBQG1',
      6: 'https://youtube.com/playlist?list=PLVLoWQFkZbhXfhBhPbeSQearcURYl46Oh&si=q_oVlifpDqexc4KQ',
      7: 'https://youtube.com/playlist?list=PLVLoWQFkZbhVk1XjMOLPPjbAsEFRP0pSG&si=TskaO20WLzBC3oCE',
      8: 'https://youtube.com/playlist?list=PLVLoWQFkZbhW36wcblwQD3ViXkRzQV8Ka&si=pkqNa7pdJailj3Ac',
      9: 'https://youtube.com/playlist?list=PLVLoWQFkZbhXXAOBv5pdiTibLiz3bw6Dn&si=iboua0cPQIS2kEej',
      10: 'https://youtube.com/playlist?list=PLVLoWQFkZbhXrQ9yWGIsddggoR8utp4eC&si=t33jLMpzhF8P4hCn',
    },
    // Social Studies 6-10
    social: {
      6: 'https://youtube.com/playlist?list=PLVLoWQFkZbhW-dCeym7BoXL-2GkHtCmDH&si=iB-ufrU8bipJBJju',
      7: 'https://youtube.com/playlist?list=PLVLoWQFkZbhVMWps1ei3dwR-P-zOwNG_u&si=uWg8EU2R3MtLzm-Z',
      8: 'https://youtube.com/playlist?list=PLVLoWQFkZbhW6SE7MbRvKMl_RZsPlUDGE&si=2_ppBJnSResr7zEU',
      9: 'https://youtube.com/playlist?list=PLVLoWQFkZbhVxEF-tkn0xnqmy0FY2ybqg&si=c5vrTEFDCNtG8yGd',
      10: 'https://youtube.com/playlist?list=PLv2hpilqtBVnKta5CnBXOwPCPfRRtOhXI&si=zDKhU5X1DfNO6MYX',
    },
    // Other subjects can be added later (e.g., hindi, social) when surfaced in UI
  }

  const getVideoUrlForUserGrade = (subjectId: string | null) => {
    if (!subjectId) return undefined
    const gStr = String(user?.grade ?? '')
    const direct = parseInt(gStr, 10)
    const match = parseInt((gStr.match(/\d+/)?.[0] ?? ''), 10)
    const gradeNum = Number.isFinite(direct) ? direct : (Number.isFinite(match) ? match : 0)
    return gradeNum ? subjectVideoLinks[subjectId]?.[gradeNum] : undefined
  }

  const getVideoUrlForClass = (subjectId: string | null, cls: number) => {
    if (!subjectId) return undefined
    return subjectVideoLinks[subjectId]?.[cls]
  }

  useEffect(() => {
    try {
      const saved = localStorage.getItem('videoLikesV2')
      if (saved) {
        setVideoLikes(JSON.parse(saved))
      } else {
        setVideoLikes({})
      }
    } catch (_) {
      setVideoLikes({})
    }
  }, [])

  const likeClass = (subjectId: string, cls: number) => {
    setVideoLikes(prev => {
      const subjectLikes = prev[subjectId] || {}
      const next = { ...prev, [subjectId]: { ...subjectLikes, [cls]: (subjectLikes?.[cls] || 0) + 1 } }
      try { localStorage.setItem('videoLikesV2', JSON.stringify(next)) } catch {}
      return next
    })
  }

  // -------------------------------
  useEffect(()=>{
    console.log("Use effect")
    fetch('https://tatvab.onrender.com/progress', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    phone_no: user?.phone_no || user?.phoneNumber,
  }),
})
  .then((response) => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then((data) => {
    let pg = {"M_Q" : data.M_Q|| 0,"S_Q" :  data.S_Q|| 0,"E_Q" : data.E_Q || 0}
    setSubjectProgress(pg)
    console.log(SubjectProgress)
  })
  .catch((error) => {
    console.error('Error:', error);
  });

  },[])
  const subjects = [
    {
      id: "math",
      nameKey: "mathematics" as const,
      planetKey: "planetNumerus" as const,
      icon: "🔢",
      color: "from-blue-500 to-cyan-500",
      progress: Math.min(100, (SubjectProgress.M_Q / 10) * 100),
      chapters: 10,
      completedChapters: SubjectProgress.M_Q,
      unlocked: true,
      stars: 23,
      questions: [
        "Hey kiddo! Can you tell me what 2+2 equals or I'll make all calculators disappear from this galaxy? 🤖",
        "Little space explorer, what's the square root of 16? Answer correctly or I'll hide all the numbers in the universe! 🚀",
        "Young mathematician, if you have 5 apples and eat 2, how many are left? Get it wrong and I'll turn all fruits into vegetables! 🍎",
      ],
    },
    {
      id: "science",
      nameKey: "science" as const,
      planetKey: "planetScientia" as const,
      icon: "🧪",
      color: "from-green-500 to-emerald-500",
      progress: Math.min(100, (SubjectProgress.S_Q / 10) * 100),
      chapters: 10,
      completedChapters: SubjectProgress.S_Q,
      unlocked: true,
      stars: 15,
      questions: [
        "Heyy kiddo, tell me what is photosynthesis or I will rule this galaxy! 🌱",
        "Little scientist, what gas do plants breathe in? Answer wrong and I'll make all plants glow purple! 🧪",
        "Young explorer, how many bones are in the human body? Get it right or I'll make everyone's bones sparkle! ✨",
      ],
    },
    {
      id: "english",
      nameKey: "english" as const,
      planetKey: "planetLingua" as const,
      icon: "📚",
      color: "from-purple-500 to-pink-500",
      progress: Math.min(100, (SubjectProgress.E_Q / 10) * 100),
      chapters: 10,
      completedChapters: SubjectProgress.E_Q,
      unlocked: true,
      stars: 28,
      questions: [
        "Hey there wordsmith! What's the opposite of 'happy'? Answer wrong and I'll make all books speak in riddles! 📖",
        "Little poet, can you give me a word that rhymes with 'cat'? Fail and I'll make all cats meow in Shakespearean! 🐱",
        "Young writer, what's a noun? Get it wrong and I'll turn all words into emojis! 😄",
      ],
    },
    {
      id: "history",
      nameKey: "history" as const,
      planetKey: "planetChronos" as const,
      icon: "🏛️",
      color: "from-orange-500 to-red-500",
      progress: 0,
      chapters: 15,
      completedChapters: 0,
      unlocked: false,
      stars: 0,
      questions: [],
    },
    {
      id: "geography",
      nameKey: "geography" as const,
      planetKey: "planetTerra" as const,
      icon: "🌍",
      color: "from-teal-500 to-blue-500",
      progress: 0,
      chapters: 12,
      completedChapters: 0,
      unlocked: false,
      stars: 0,
      questions: [],
    },
    {
      id: "hindi",
      nameKey: "hindi" as const,
      planetKey: "planetLingua" as const,
      icon: "📝",
      color: "from-rose-500 to-red-500",
      progress: 0,
      chapters: 10,
      completedChapters: 0,
      unlocked: true,
      stars: 12,
      questions: [],
    },
    {
      id: "social",
      nameKey: "social" as const,
      planetKey: "planetTerra" as const,
      icon: "🌐",
      color: "from-yellow-500 to-amber-500",
      progress: 0,
      chapters: 10,
      completedChapters: 0,
      unlocked: true,
      stars: 9,
      questions: [],
    },
  ]

  const getRandomQuestion = (subjectId: string) => {
    const subject = subjects.find((s) => s.id === subjectId)
    if (subject && subject.questions.length > 0) {
      return subject.questions[Math.floor(Math.random() * subject.questions.length)]
    }
    return "Ready to explore this amazing subject? Let's start learning! 🚀"
  }

  return (
    <div className="p-4 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          {t("galaxyMap")} 🌌
        </h1>
        <p className="text-muted-foreground">{t("chooseYourPlanet")}</p>
      </div>

      <div className="space-y-4">
        {subjects.map((subject) => (
          <Card
            key={subject.id}
            className={cn(
              "relative overflow-hidden border-2 transition-all duration-300",
              subject.unlocked
                ? "border-primary/20 hover:border-primary/40 hover:shadow-lg cursor-pointer"
                : "border-muted/20 opacity-60",
            )}
          >
            <CardContent className="p-4" >
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center text-2xl relative",
                    subject.unlocked ? "animate-glow" : "grayscale",
                  )}
                >
                  <div
                    className={cn(
                      "w-full h-full rounded-full bg-gradient-to-br flex items-center justify-center",
                      subject.color,
                    )}
                  >
                    {subject.unlocked ? subject.icon : <Lock className="w-6 h-6 text-white" />}
                  </div>
                  {subject.unlocked && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-accent rounded-full flex items-center justify-center animate-orbit">
                      <Star className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>

                <div className="flex-1 space-y-2">
                  <div>
                    <h3 className="font-bold text-foreground">{t(subject.nameKey)}</h3>
                    <p className="text-sm text-muted-foreground">{t(subject.planetKey)}</p>
                  </div>

                  {subject.unlocked ? (
                    <>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <BookOpen className="w-3 h-3" />
                          <span>
                            {subject.completedChapters}/{subject.chapters} {t("chapters")}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-accent" />
                          <span>
                            {subject.stars} {t("stars")}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>{t("progress")}</span>
                          <span>{subject.progress}%</span>
                        </div>
                        <Progress value={subject.progress} className="h-2" />
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Lock className="w-4 h-4" />
                      <span>{t("completMoreMissions")}</span>
                    </div>
                  )}
                </div>

                {subject.unlocked && (
                  <div className="flex flex-col gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-accent/20 hover:bg-accent/10 bg-transparent"
                      // onClick={() => setSelectedSubject(subject.id)}
                      onClick={
                        () => {
                          quizID(subject.id)
                          onNavigate("quiz");
                        }
                      }
                    >
                      <MessageCircle className="w-4 h-4 mr-1" />
                      {t("askMe")}
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      className="border-accent/20 hover:bg-accent/10 bg-transparent"
                      onClick={() => { setVideoSubject(subject.id); setVideoModalOpen(true) }}
                    >
                      Video
                    </Button>

                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground"
                      onClick={async () => {
                        setTopicsSubject(subject.id)
                        if (pdfGroups.length === 0 && !pdfLoading) {
                          try {
                            setPdfLoading(true)
                            setPdfError(null)
                            const res = await fetch('/api/pdfs')
                            const data = await res.json()
                            if (data?.ok) {
                              setPdfGroups(Array.isArray(data.data) ? data.data : [])
                            } else {
                              setPdfError(data?.error || 'Failed to load PDFs')
                            }
                          } catch (e: any) {
                            setPdfError(e?.message || 'Failed to load PDFs')
                          } finally {
                            setPdfLoading(false)
                          }
                        }
                      }}
                    >
                      {t("explore")}
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-primary/5 border-2 border-dashed border-primary/30">
        <CardContent className="p-6 text-center space-y-2">
          <div className="text-4xl text-primary" style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}>
            🚀
          </div>
          <h3 className="font-bold text-foreground">{t("morePlanetsComingSoon")}</h3>
          <p className="text-sm text-muted-foreground">{t("keepExploring")}</p>
        </CardContent>
      </Card>

      {selectedSubject && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md bg-card border-border/50 animate-in slide-in-from-bottom-4">
            <CardContent className="p-6 space-y-4">
              <div className="text-center space-y-2">
                <div className="text-4xl">🤖</div>
                <h3 className="text-lg font-bold text-primary">{t("mascotChallenge")}</h3>
              </div>

              <div className="bg-muted/20 rounded-lg p-4 border border-border/50">
                <p className="text-sm leading-relaxed">{getRandomQuestion(selectedSubject)}</p>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setSelectedSubject(null)} className="flex-1">
                  {t("later")}
                </Button>
                <Button
                  onClick={() => {
                    if (selectedSubject) {
                      const question = getRandomQuestion(selectedSubject);
                      localStorage.setItem("currentChallenge", JSON.stringify({ question }));
                    }
                    setSelectedSubject(null); // Close modal
                    window.dispatchEvent(new Event("openMascot")); // Open mascot
                  }}
                  className="flex-1 bg-gradient-to-r from-primary to-secondary text-primary-foreground"
                >
                  {t("acceptChallenge")}
                </Button>


              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {videoModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg bg-card border-border/50 animate-in slide-in-from-bottom-4">
            <CardContent className="p-6 space-y-4">
              <div className="text-center space-y-1">
                <h3 className="text-lg font-bold text-primary">Videos by Class</h3>
                <p className="text-sm text-muted-foreground">Choose your class playlist for this subject. Like your class to bookmark.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[60vh] overflow-auto">
                {(() => {
                  const sid = videoSubject
                  const map = sid ? subjectVideoLinks[sid] : undefined
                  const classes = map ? Object.keys(map).map(Number).sort((a,b)=>a-b) : []
                  return classes.length > 0 ? classes.map((cls) => (
                    <div key={cls} className="border rounded-lg p-3 flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">Class {cls}</span>
                        <span className="text-xs text-muted-foreground">❤️ {(videoLikes?.[sid || '']?.[cls]) || 0}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="flex-1 bg-gradient-to-r from-primary to-secondary text-primary-foreground"
                          onClick={() => {
                            const url = getVideoUrlForClass(sid || null, cls)
                            if (url) window.open(url, '_blank', 'noopener,noreferrer')
                          }}
                        >
                          Open
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => sid && likeClass(sid, cls)}
                        >
                          Like
                        </Button>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center text-sm text-muted-foreground col-span-2">No playlists configured for this subject yet.</div>
                  )
                })()}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => { setVideoModalOpen(false); setVideoSubject(null) }} className="flex-1">
                  {t("later")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {topicsSubject && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg bg-card border-border/50 animate-in slide-in-from-bottom-4">
            <CardContent className="p-6 space-y-4">
              <div className="text-center space-y-1">
                <h3 className="text-lg font-bold text-primary">{t("explore")}</h3>
                <p className="text-sm text-muted-foreground">PDFs available</p>
              </div>

              {pdfLoading && (
                <div className="text-center text-sm text-muted-foreground">Loading…</div>
              )}
              {pdfError && (
                <div className="text-center text-sm text-red-500">{pdfError}</div>
              )}
              {!pdfLoading && !pdfError && (
                <div className="space-y-4 max-h-[60vh] overflow-auto">
                  {pdfGroups.length === 0 && (
                    <div className="text-center text-sm text-muted-foreground">No PDFs found</div>
                  )}
                  {pdfGroups.map((group: any) => (
                    <div key={group.folder} className="space-y-2">
                      <div className="font-semibold">{group.folder}</div>
                      <div className="grid grid-cols-1 gap-2">
                        {group.files.map((f: any) => (
                          <a
                            key={f.url}
                            href={f.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-primary underline break-all"
                          >
                            {f.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setTopicsSubject(null)} className="flex-1">
                  {t("later")}
                </Button>
                <Button
                  onClick={() => {
                    window.open('https://www.pseb.ac.in/books', '_blank', 'noopener,noreferrer')
                  }}
                  className="flex-1 bg-gradient-to-r from-primary to-secondary text-primary-foreground"
                >
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
