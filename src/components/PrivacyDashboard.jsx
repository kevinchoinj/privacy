import { useState, useEffect } from 'react'
import PasswordLeakReport from './PasswordLeakReport'
import SocialMediaReport from './SocialMediaReport'
import SubscriptionBanner from './SubscriptionBanner'
import './PrivacyDashboard.css'

const PrivacyDashboard = ({ devSubscriptionOverride = null }) => {
  const [email] = useState('user@example.com') // Mock user email
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [passwordLeaks, setPasswordLeaks] = useState(null)
  const [socialMediaData, setSocialMediaData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [scanComplete, setScanComplete] = useState(false)

  // Use dev override if provided, otherwise use component state
  const effectiveSubscriptionStatus = devSubscriptionOverride !== null ? devSubscriptionOverride : isSubscribed

  useEffect(() => {
    // Auto-scan on component mount
    const performPrivacyScan = async () => {
      setLoading(true)
      setScanComplete(false)
      
      try {
        // Simulate scanning delay for dramatic effect
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // Get privacy threats
        const passwordData = await fetchPasswordLeaks()
        const socialData = await fetchSocialMediaData()
        
        setPasswordLeaks(passwordData)
        setSocialMediaData(socialData)
        setScanComplete(true)
      } catch (error) {
        console.error('Privacy scan failed:', error)
      } finally {
        setLoading(false)
      }
    }

    performPrivacyScan()
  }, [])

  const fetchPasswordLeaks = async () => {
    // Return mock data directly - simulating finding threats for the user
    return{
    "23 Million BTC Combos": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Password": "blahface"
            }
        ],
        "Description": "In 2019, a list of mail and passwords in the form of a simple text was published on the Web. This collection included 23 million records collected from sites related to cryptocurrencies. This collection was used to hacking accounts on crypto -streaks."
    },
    "Adobe": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Password": "D9jkOUKGF04="
            }
        ],
        "Description": "In October 2013, 153 million records of Adobe accounts containing names, mail, encrypted passwords and tips for them in the form of text were hacked. Password cryptography was terrible and quickly hacked them."
    },
    "AntiPub by Nik_Tesla": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Password": "blahface!"
            },
            {
                "Email": "dan@harknesslabs.com",
                "Password": "testing"
            }
        ],
        "Description": "The so-called “anti-Russian” scenes are used by hackers to analyze new leaks for the presence of unique records. Usually they contain mail and passwords to them, collected from various leaks. Specifically, this list was published in March 2020 and included 3.2 billion lines. After removing duplicate records from the collections, it remains 252 million lines in it."
    },
    "Apollo": {
        "Data": [
            {
                "City": "Fort Lauderdale",
                "Country": "United States",
                "Email": "dan@harknesslabs.com",
                "Full Name": "Daniel Saltman",
                "ID": "5a0ae936f3e5bbdfdc958beb",
                "JobStartDate": "2014-12-01",
                "LinkedinURL": "https://www.linkedin.com/pub/daniel-blake-saltman/17/856/141",
                "Post Code": "33316",
                "State": "Florida"
            },
            {
                "City": "Fort Lauderdale",
                "Country": "United States",
                "Email": "dan@harknesslabs.com",
                "Full Name": "Daniel Saltman",
                "ID": "573d1be6f3e5bb2ebdeb25f9",
                "JobStartDate": "2014-12-01",
                "LinkedinURL": "http://www.linkedin.com/pub/daniel-blake-saltman/17/856/141",
                "Post Code": "33316",
                "State": "Florida",
                "Title": "CEO",
                "Work": "ceo"
            },
            {
                "City": "Fort Lauderdale",
                "Country": "United States",
                "Email": "dan@harknesslabs.com",
                "Full Name": "Daniel Saltman",
                "ID": "57e975aaf3e5bb2f2e686c71",
                "JobStartDate": "2014-12-01",
                "LinkedinURL": "http://www.linkedin.com/pub/daniel-blake-saltman/17/856/141",
                "Post Code": "33316",
                "State": "Florida",
                "Title": "CEO",
                "Work": "ceo"
            }
        ],
        "Description": "In July 2018, the APOLLO startup left a database containing billions of lines. Among them there were 126 million unique address addresses, as well as the names, place of work, the role of people and their whereabouts."
    },
    "BTC-E": {
        "Data": [
            {
                "Balance": "0",
                "Email": "dan@harknesslabs.com",
                "Full Name": "sighforce",
                "IP": "67.188.118.164",
                "Language": "en",
                "Username": "harknesslabs",
                "Password(HASH)": "aea5f222eaa51cdc603544965fb3646d1f8962ed41e4392c93af339b1efa0ddad3ec315c51c5d9840d79220244b8b05155b9d39e025cec4d621fba0b6f3f38cf",
                "Created On (UNIX)": "1366917474"
            }
        ],
        "Description": "In October 2014, Bitcoin-Birzha BTC-E was hacked and 568 thousand accounts were compromised. The data included email addresses, IP addresses, wallet balance and hash passwords."
    },
    "Bitly": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Username": "harknesslabs",
                "Password(SHA1)": "1cf81dab501901ccc5c8d31fd8b5e371"
            },
            {
                "Email": "dan@harknesslabs.com",
                "Password": "testing"
            }
        ],
        "Description": "In May 2014, the company announced Bitly to reduce and monetize links that it suffered from data leakage. The published data contained 9.3 million unique email addresses, as well as users' names and hashed SHA1 passwords. In rare cases, the Bcrypt algorithm was used."
    },
    "BlankMediaGames": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "IP": "72.28.143.25",
                "Username": "harkdano",
                "Password(Hash)": "$H$9Yrs7xJCm0yFQ4e5aVIyTPXt.KWFyH."
            },
            {
                "Email": "dan@harknesslabs.com",
                "Password": "nothanks"
            }
        ],
        "Description": "In December 2018, the Town of Salem website created by Blankmediagames leaked to data. The data contained 7.6 million unique email addresses. Also in the leak were names, IP addresses, shopping and passwords in the form of Heshee Phpass. Blankmediagames did not answer numerous attempts to contact about the incident."
    },
    "BreachedForum Combolists": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Password": "blahface!"
            },
            {
                "Email": "dan@harknesslabs.com",
                "Password": "fr0xeles"
            }
        ],
        "Description": "Breached.vc is the most famous site for publishing various leaks. This database contains all files from the “Combolists” section, downloaded on 02.22.2023. In this section there were 2200 databases containing 170GB data (5 billion lines). After the deduplication and removal of the lines from the collections, only 770 million remained. Data contains only mail and passwords."
    },
    "COMB+12billion": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Password": "fr0xeles"
            }
        ],
        "Description": "Two huge combohylers called CompilationOFManyBreaches and 12Billion Special appeared in February 2021 and in September 2022, respectively. Each of them contained more than 3 billion unique mails and passwords to them. Most of the data was taken from the collections of 1-5 and the GA $ PACC comprehensist, after their removal, only 211 million lines remained."
    },
    "Cit0Day": {
        "Data": [
            {
                "Category": "Alcohol",
                "Email": "dan@harknesslabs.com",
                "Leak Site": "lovescotch.com",
                "Password(MD5)": "ad4fedc3f7fdd16cd2f59c2e4a4167ed"
            }
        ],
        "Description": "CIT0DAY is an now non -existent service for the search for e -mail among various leaks. After its closure in November 2020, a collection of more than 23,000 hacked sites fell into open access. The data was sorted into several dozen categories and contained more than 226 million posts and passwords to them. Some passwords were protected with the help of hashes."
    },
    "Cloudata": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Password": "blahface!"
            },
            {
                "Email": "dan@harknesslabs.com",
                "Password": "nothanks"
            },
            {
                "Email": "dan@harknesslabs.com",
                "Password": "testing"
            }
        ],
        "Description": "Large collection of email:password. The database was assembled from multiple files on May 18, 2023. Initially, all databases weighed 338 GB (11 billion rows). After removing duplicates and data from the collections, about 2 billion remained."
    },
    "Collection": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Password": "blahface"
            },
            {
                "Collection Numbers": "2,4",
                "Email": "dan@harknesslabs.com",
                "Password": "harknesslabs"
            }
        ],
        "Description": "In January 2019, a collection of 5 parts appeared by a hacker forum, which are a combination of data from different sites. The collection contained 108 thousand files with a total size of 870GB. These files had 26 billion lines containing mail and password. However, many values ​​were repeated many times, and there were only 4.3 billion unique couples. Nevertheless, this collection is considered the largest leak in history."
    },
    "Collection #1": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Leak Site": "Poloniex",
                "Password": "blahface"
            }
        ],
        "Description": "In January 2019, 5 collections appeared at the popular hacker forum, which are a combination of data from many other leaks. This is the first of the found collections. It contained 12.300 files with a total size of 87 GB. The collection has more than 2.5 billion lines with posts and passwords from them. There were only 1.25 billion unique lines. For many lines, a site was indicated on which a leak occurred."
    },
    "Collection of 7,651 databases": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Leak Site": "All_goods_S",
                "Password": "blahface"
            },
            {
                "Email": "dan@harknesslabs.com",
                "Leak Site": "mo_4",
                "Password": "blahface"
            },
            {
                "Email": "dan@harknesslabs.com",
                "Leak Site": "money 1.11.2017",
                "Password": "blahface"
            },
            {
                "Email": "dan@harknesslabs.com",
                "Leak Site": "Poloniex",
                "Password": "blahface"
            }
        ],
        "Description": "In December 2022, all databases from the hacker data on trade trade were posted to open access. In total, 7651 leaks were published. The data contained only mail and passwords in the form of open text. Total 493 million records in all bases."
    },
    "Disqus": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Username": "danblake",
                "Password(SHA1)": "sha1$29516$76037596a40997f0e597be338616fb6c3f8049fb",
                "Created On": "2010-05-06 06:43:16"
            }
        ],
        "Description": "In October 2017, the DISQUS blog comments service announced a leak. The violation is dated July 2012 but was not revealed earlier. The leak contained 17.5 million mail and user names."
    },
    "GPSUnderground": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "IP": "72.28.129.87",
                "Username": "harkdan",
                "Password(MD5+Salt)": "c66460630288be8a7327735397cef260",
                "Salt": "al0pC&__uH8>U\\=!,f0\\W/z`SqilOB"
            }
        ],
        "Description": "At the beginning of 2017, the GPS Underground was among many compromised websites based on Vbulletin, which were sold on the Internet. The leak occurred in mid-2016 and included 670 thousand entries with user names, email addresses, IP addresses, birth dates and passwords in the form of haveh MD5 with salt."
    },
    "Ga$$Pacc": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Leak Site": "GameSalad.com",
                "Password": "blahface"
            },
            {
                "Email": "dan@harknesslabs.com",
                "Leak Site": "MyHeritage.com",
                "Password": "blahface"
            },
            {
                "Email": "dan@harknesslabs.com",
                "Leak Site": "Poloniex.com",
                "Password": "blahface"
            },
            {
                "Email": "dan@harknesslabs.com",
                "Leak Site": "BlankMediaGames.com",
                "Password": "nothanks"
            },
            {
                "Email": "dan@harknesslabs.com",
                "Leak Site": "Bitly.com",
                "Password": "testing"
            }
        ],
        "Description": "In 2020, a set of decrypted databases containing 580 million emails and passwords was made publicly available. The data was obtained from 243 different leaks and contained only mails and unencrypted passwords."
    },
    "GameSalad": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Password": "blahface"
            }
        ],
        "Description": "In February 2019, the Game Salad game and creation site suffered from data leakage. The incident affected 1.5 million accounts and revealed the email addresses, user names, IP addresses and passwords in the form of hashs Sha-256."
    },
    "Gemini": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Phone": "805-XXX-5764"
            }
        ],
        "Description": "At the end of 2022, the data, probably taken from the Gemini cryptocurrencies, were posted at the hacker forum. The data consisted of email addresses and phone numbers that Gemini later attributed to the incident from a third -party supplier. The numbers were indicated in format 123-XXX-7890. They are partial numbers and do not include the average 3 digits. In total, 5.7 million users were injured."
    },
    "Gravatar scrape 2023": {
        "Data": [
            {
                "Avatar": "https://secure.gravatar.com/avatar/13283fcf2b87cf9d00f811f6c48a6eb1",
                "Email": "dan@harknesslabs.com",
                "Username": "dantinychat"
            }
        ],
        "Description": "The Gravatar service allows users to use one avatar on many services. In January 2023, with the help of scraping, 61 million users were collected from it. They included mail, nicknames and avatars."
    },
    "Have I Been Drained Crypto": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Phone": "805-XXX-5764"
            }
        ],
        "Description": "This base is a compilation of several large leaks associated with cryptocurrency. The database contains about 12 million emails, as well as, in some cases, mail, names, phone numbers, addresses of residence and balance data."
    },
    "Last.fm": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Username": "harknesslabs",
                "Password(MD5)": "6c6b4b000916a76e700023d7f10fbbdf",
                "Created On": "2009-07-08 16:26:56",
                "Url": "http://www.last.fm/"
            }
        ],
        "Description": "In March 2012, the Last.fm music site was hacked and 43 million post and passwords MD5 were disclosed. The site found out about the incident right away, but hid it and the scale of the leak was not known until September 2016."
    },
    "LeakBase Collection": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Password": "fr0xeles"
            }
        ],
        "Description": "Leakbase.cc is one of the sites on which various leaks are published. This base contains all the leaks from the Mixed Database section on this site containing mail and passwords. This section had 50GB files (1.5 billion rows). After the deduplication and removal of the lines from the collections, only 210 million remained. The data was downloaded in early 2023."
    },
    "MIX Database": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Password": "blahface"
            },
            {
                "Email": "dan@harknesslabs.com",
                "Password": "nothanks"
            }
        ],
        "Description": "In May 2022, a collection containing 464 million e -mails and simple text passwords received as a result of various leaks appeared on the hacker forum."
    },
    "MyHeritage": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Password": "blahface"
            }
        ],
        "Description": "In October 2017, the genealogical site Myheritage was leaked. This became known after 7 months. More than 92 million of customers' records, including mail and hash passwords with SHA-1 salt, were disclosed."
    },
    "MySpace": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Username": "538424019",
                "Password": "blahface"
            }
        ],
        "Description": "Around 2008, MySpace leaked data due to which almost 360 million accounts were disclosed. In May 2016, the data was put up for sale on the website of the Real Deal Dark Market and included email addresses, the names of users and hashs Shaha1 of the first 10 passwords converted to the lower register and stored without salt. The exact date of hacking is unknown."
    },
    "Opentable": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Password": "blahface"
            }
        ],
        "Description": "The leak occurred on the Opentable.com website, which specializes in the selection and order of tables in restaurants. The leak occurred in 2020 and contained 12 million mailing addresses and passwords to them."
    },
    "PeopleDataLabs": {
        "Data": [
            {
                "Address": "miami, florida, united states",
                "Email": "dan@harknesslabs.com",
                "Full Name": "daniel saltman"
            }
        ],
        "Description": "In October 2019, a server with 12 billion records of personal data was discovered. They belonged to PEOPLEDATALABS engaged in data enrichment. 622 million posts, phones and places of work were injured."
    },
    "TeraBase64": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Password": "blahface"
            },
            {
                "Email": "dan@harknesslabs.com",
                "Password": "harknesslabs"
            }
        ],
        "Description": "A huge collection of files, published in February 2020 by a man with a pseudonym @httsmvkcom. It contained 3.2 billion lines with mail and passwords in the form of a simple text, but there were only 1.28 billion unique lines. All these data were most likely obtained from many other leaks."
    },
    "Trello": {
        "Data": [
            {
                "Avatar": "https://trello-members.s3.amazonaws.com/51149c581172d86d6c009726/29f4eee2adb8ec9287d979f91eeeee97",
                "Email": "dan@harknesslabs.com",
                "Full Name": "dan",
                "Username": "dansaltman",
                "Url": "https://trello.com/dansaltman"
            }
        ],
        "Description": "Trello is a cloud service for managing teams and projects. At the beginning of 2024, the base of this service containing more than 15 million users was laid out at one of the forums. Data includes the name, mail, user nicknames and links to their profiles. The data was probably obtained using parsing."
    },
    "VerificationsIO": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com"
            }
        ],
        "Description": "In February 2019, the Verifications.io post checks service suffered. Data in Mongodb were left in the public domain without a password, which opened 763 million unique mail, phones and IP. The data did not include passwords."
    },
    "Walmart": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Password": "blahface"
            }
        ],
        "Description": "Walmart is a network of wholesale and retail. At the end of 2018, a leak of data from its users of unknown origin appeared on the network. The leak contains 3.2 million e -mail and passwords to them in the form of an open text."
    },
    "cBANK": {
        "Data": [
            {
                "Email": "dan@harknesslabs.com",
                "Password": "blahface"
            }
        ],
        "Description": "In 2022, a private comprehensive officer was sold on the network containing 400 million posts and passwords to them. There were 260 million unique lines. The comboist was sold for $ 650, but now it is available to everyone. To increase the uniqueness of the data, sellers change the register of some passwords and diluted data with generated lines. Despite the name, this collection is not related to the leak of the Central Bank in March 2022."
    }
}
  }

  const fetchSocialMediaData = async () => {
    // Return mock social media data
    return {
    "checker": {
        "ea.com": true,
        "nytimes.com": true,
        "quora.com": true,
        "codepen.io": true,
        "fiverr.com": true,
        "ancestry.fr": true,
        "spotify.com": true,
        "bethesda.net": true,
        "dehashed.com": true,
        "mydisney.com": true,
        "activision.com": true,
        "eventbrite.com": true,
        "hackerrank.com": true,
        "battle.net": true,
        "robinhood.com": true,
        "webtoons.com": true,
        "99designs.com": true,
        "asus.com": true,
        "corsair.com": true,
        "stackoverflow.com": true,
        "amazon.com": true
    },
    "microsoft": [
        {
            "Display Name": "dan saltman",
            "Location": "US",
            "Created On": "2009-04-16T03:52:25.857Z",
            "Modified On": "2025-09-09T10:39:50.373Z",
            "CID": "10a7108245819014",
            "Email": "dan@harknesslabs.com",
            "image_base64": "PCEtLSBDb3B5cmlnaHQgKEMpIE1pY3Jvc29mdCBDb3Jwb3JhdGlvbi4gQWxsIHJpZ2h0cyByZXNlcnZlZC4gLS0+PCFET0NUWVBFIGh0bWw+PCEtLSBTZXJ2ZXJJbmZvOiBTTjFQRVBGMDAwNEQ4QUYgMTYuMC4zMDczMS4zIExvY1ZlcjowIC0tPjwhLS0gUHJlcHJvY2Vzc0luZm86IENCQS0wODE4XzIxMDAxMjo3OWJjMDYwN2MwMDAwMEwsIDIwMjUtMDgtMThUMjE6MjI6MjUuMTU2NDc1NS0wNzowMCAtIFZlcnNpb246IDE2LDAsMzA3MzEsMyAtLT48IS0tIFJlcXVlc3RMQ0lEOiAxMDMzLCBNYXJrZXQ6RU4tVVMsIFByZWZDb3VudHJ5OiBVUywgTGFuZ0xDSUQ6IDEwMzMsIExhbmdJU086IEVOIC0tPjxodG1sIGRpcj0ibHRyIiBsYW5nPSJFTi1VUyI+PGhlYWQ+PG1ldGEgaHR0cC1lcXVpdj0iQ29udGVudC1UeXBlIiBjb250ZW50PSJ0ZXh0L2h0bWw7IGNoYXJzZXQ9dXRmLTgiLz48bWV0YSBodHRwLWVxdWl2PSJYLVVBLUNvbXBhdGlibGUiIGNvbnRlbnQ9IklFPUVkZ2UiLz48bGluayByZWw9InByZWNvbm5lY3QiIGhyZWY9Imh0dHBzOi8vYWNjdGNkbi5tc2F1dGgubmV0IiBjcm9zc29yaWdpbj4KPGxpbmsgcmVsPSJwcmVjb25uZWN0IiBocmVmPSJodHRwczovL2FjY3RjZG4ubXNmdGF1dGgubmV0IiBjcm9zc29yaWdpbj4KPGxpbmsgcmVsPSJwcmVjb25uZWN0IiBocmVmPSJodHRwczovL2xvZ2luY2RuLm1zZnRhdXRoLm5ldCIgY3Jvc3NvcmlnaW4+CjxtZXRhIGh0dHAtZXF1aXY9IngtZG5zLXByZWZldGNoLWNvbnRyb2wiIGNvbnRlbnQ9Im9uIj4KPGxpbmsgcmVsPSJkbnMtcHJlZmV0Y2giIGhyZWY9Imh0dHBzOi8vYWNjdGNkbi5tc2F1dGgubmV0LyI+CjxsaW5rIHJlbD0iZG5zLXByZWZldGNoIiBocmVmPSJodHRwczovL2FjY3RjZG4ubXNmdGF1dGgubmV0LyI+CjxsaW5rIHJlbD0iZG5zLXByZWZldGNoIiBocmVmPSJodHRwczovL2FjY3RjZG5tc2Z0dXN3ZTIuYXp1cmVlZGdlLm5ldC8iPgo8bGluayByZWw9ImRucy1wcmVmZXRjaCIgaHJlZj0iaHR0cHM6Ly9sb2dpbmNkbi5tc2F1dGgubmV0LyI+CjxsaW5rIHJlbD0iZG5zLXByZWZldGNoIiBocmVmPSJodHRwczovL2xvZ2luY2RuLm1zZnRhdXRoLm5ldC8iPgo8bGluayByZWw9ImRucy1wcmVmZXRjaCIgaHJlZj0iaHR0cHM6Ly9sZ2luY2RubXNmdHVzd2UyLmF6dXJlZWRnZS5uZXQvIj4KPGJhc2UgaHJlZj0iaHR0cHM6Ly9sb2dpbi5saXZlLmNvbSIvPjxzY3JpcHQgdHlwZT0idGV4dC9qYXZhc2NyaXB0IiBub25jZT0iNjZmd1g1Q3pTZ3gzcjZadnc3WFVtNGRUUEk2WDdmWlFPMjRBOXZCMHV6OD0iPiFmdW5jdGlvbih0LGUpe2Zvcih2YXIgciBpbiBlKXRbcl09ZVtyXX0odGhpcyxmdW5jdGlvbih0KXtmdW5jdGlvbiBlKG4pe2lmKHJbbl0pcmV0dXJuIHJbbl0uZXhwb3J0czt2YXIgYT1yW25dPXtleHBvcnRzOnt9LGlkOm4sbG9hZGVkOiExfTtyZXR1cm4gdFtuXS5jYWxsKGEuZXhwb3J0cyxhLGEuZXhwb3J0cyxlKSxhLmxvYWRlZD0hMCxhLmV4cG9ydHN9dmFyIHI9e307cmV0dXJuIGUubT10LGUuYz1yLGUucD0iIixlKDApfShbZnVuY3Rpb24odCxlKXshZnVuY3Rpb24odCxlKXtmdW5jdGlvbiByKHQsZSxyKXt0JiYiZnVuY3Rpb24iPT10eXBlb2YgdC5hZGRFdmVudExpc3RlbmVyP3QuYWRkRXZlbnRMaXN0ZW5lcihlLHIsITApOnQmJnQuYXR0YWNoRXZlbnQmJnQuYXR0YWNoRXZlbnQoIm9uIitlLHIsITApfXZhciBuPVtdO3IoZSwibG9hZCIsZnVuY3Rpb24odCl7dC50YXJnZXQmJiJoYW5kbGUtZXJyb3ItdGFnIj09PXQudGFyZ2V0LmNsYXNzTmFtZSYmJExvYWRlci5Pbih0LnRhcmdldCl9KSxyKGUsImVycm9yIixmdW5jdGlvbih0KXt0LnRhcmdldCYmImhhbmRsZS1lcnJvci10YWciPT09dC50YXJnZXQuY2xhc3NOYW1lJiYkTG9hZGVyLk9uKHQudGFyZ2V0LCEwKX0pLHIodCwiZXJyb3IiLGZ1bmN0aW9uKHQpe3QmJnQubWVzc2FnZSYmbi5wdXNoKHQubWVzc2FnZSl9KSx0LiRFcnJvcnM9bix0LiRBZGRMaXN0ZW5lcj1yfSh3aW5kb3csZG9jdW1lbnQpfV0pKTs8L3NjcmlwdD48c2NyaXB0IHR5cGU9InRleHQvamF2YXNjcmlwdCIgbm9uY2U9IjY2ZndYNUN6U2d4M3I2WnZ3N1hVbTRkVFBJNlg3ZlpRTzI0QTl2QjB1ejg9Ij52YXIgUFJPT0YgPSB7fTtQUk9PRi5UeXBlID0ge1NRU0E6IDYsIENTUzogNSwgRGV2aWNlSWQ6IDQsIEVtYWlsOiAxLCBBbHRFbWFpbDogMiwgU01TOiAzLCBISVA6IDgsIEJpcnRoZGF5OiA5LCBUT1RQQXV0aGVudGljYXRvcjogMTAsIFJlY292ZXJ5Q29kZTogMTEsIFN0cm9uZ1RpY2tldDogMTMsIFRPVFBBdXRoZW50aWNhdG9yVjI6IDE0LCBVbml2ZXJzYWxTZWNvbmRGYWN0b3I6IDE1LCBTZWN1cml0eUtleTogMTgsIFZvaWNlOiAtM307PC9zY3JpcHQ+PG5vc2NyaXB0PjxtZXRhIGh0dHAtZXF1aXY9IlJlZnJlc2giIGNvbnRlbnQ9IjA7IFVSTD1odHRwczovL2xvZ2luLmxpdmUuY29tL2pzRGlzYWJsZWQuc3JmP21rdD1FTi1VUyZsYz0xMDMzJnVhaWQ9MWUwZWE2YTY1YjZlNDZmN2JiOTM2YTczMjEzNDUxMDkiLz5NaWNyb3NvZnQgYWNjb3VudCByZXF1aXJlcyBKYXZhU2NyaXB0IHRvIHNpZ24gaW4uIFRoaXMgd2ViIGJyb3dzZXIgZWl0aGVyIGRvZXMgbm90IHN1cHBvcnQgSmF2YVNjcmlwdCwgb3Igc2NyaXB0cyBhcmUgYmVpbmcgYmxvY2tlZC48YnIgLz48YnIgLz5UbyBmaW5kIG91dCB3aGV0aGVyIHlvdXIgYnJvd3NlciBzdXBwb3J0cyBKYXZhU2NyaXB0LCBvciB0byBhbGxvdyBzY3JpcHRzLCBzZWUgdGhlIGJyb3dzZXIncyBvbmxpbmUgaGVscC48L25vc2NyaXB0Pjx0aXRsZT5TaWduIGluIHRvIHlvdXIgTWljcm9zb2Z0IGFjY291bnQ8L3RpdGxlPjxtZXRhIG5hbWU9InJvYm90cyIgY29udGVudD0ibm9uZSIgLz48bWV0YSBuYW1lPSJQYWdlSUQiIGNvbnRlbnQ9Imk1MDMwIi8+PG1ldGEgbmFtZT0iU2l0ZUlEIiBjb250ZW50PSI2MzUzOSIvPjxtZXRhIG5hbWU9IlJlcUxDIiBjb250ZW50PSIxMDMzIi8+PG1ldGEgbmFtZT0iTG9jTEMiIGNvbnRlbnQ9IjEwMzMiLz48bWV0YSBuYW1lPSJ2aWV3cG9ydCIgY29udGVudD0id2lkdGg9ZGV2aWNlLXdpZHRoLCBpbml0aWFsLXNjYWxlPTEuMCwgbWF4aW11bS1zY2FsZT0yLjAsIG1pbmltdW0tc2NhbGU9MS4wLCB1c2VyLXNjYWxhYmxlPXllcyIvPjxzY3JpcHQgdHlwZT0idGV4dC9qYXZhc2NyaXB0IiBub25jZT0iNjZmd1g1Q3pTZ3gzcjZadnc3WFVtNGRUUEk2WDdmWlFPMjRBOXZCMHV6OD0iPnZhciBTZXJ2ZXJEYXRhID0geyJhcnJGZWROYW1lcyI6W10sImNsaWVudEV2ZW50cyI6eyJhcHBJZCI6Ii0iLCJhcHBJbnNpZ2h0c0NvbmZpZyI6eyJpbnN0cnVtZW50YXRpb25LZXkiOiI2OWFkYzNjNzY4YmQ0ZGMwOGMxOTQxNjEyMTI0OWZjYy02NmYxNjY4YS03OTdiLTQyNDktOTVlMy02YzY2NTE3NjhjMjgtNzI5MyIsIndlYkFuYWx5dGljc0NvbmZpZ3VyYXRpb24iOnsiYXV0b0NhcHR1cmUiOnsiY2xpY2siOjAsImpzRXJyb3IiOjF9fX0sImF1dG9Qb3N0Ijp0cnVlLCJhdXRvUG9zdERlbGF5IjoxMDAwLCJkZWZhdWx0RXZlbnROYW1lIjoiSURVWF9NU0FDbGllbnRUZWxlbWV0cnlFdmVudF9XZWJXYXRzb24iLCJmbHVzaCI6NjAwMDAsIm1heEV2ZW50cyI6MSwibWluRXZlbnRzIjoxLCJwbHREZWxheSI6NTAwLCJzZXJ2aWNlSUQiOjIsInRlbGVtZXRyeUVuYWJsZWQiOnRydWUsInVzZU9uZURTRXZlbnRBcGkiOnRydWV9LCJjb3JyZWxhdGlvbklkIjoiMWUwZWE2YTY1YjZlNDZmN2JiOTM2YTczMjEzNDUxMDkiLCJlQ0JCcmFuZE1vZGUiOjIsImVDQkhlYWRlck1vZGUiOjAsImVudmlyb25tZW50IjoiUFJPRCIsImZBY3RpdmF0ZUZvY3VzT25BcHByb3ZhbE51bWJlclJlbW90ZU5HQyI6ZmFsc2UsImZBY3RpdmF0ZUtleWJvYXJkRm9jdXNPbkFwcHJvdmFsTnVtYmVyIjp0cnVlLCJmQWxsb3dDYW5jZWwiOmZhbHNlLCJmQWxsb3dHcmF5T3V0TGlnaHRCb3giOnRydWUsImZBbGxvd1Bob25lU2lnbkluIjp0cnVlLCJmQWxsb3dTa3lwZU5hbWVMb2dpbiI6dHJ1ZSwiZkFwcGxpY2F0aW9uSW5zaWdodHNFbmFibGVkIjpmYWxzZSwiZkFwcGx5QXNjaWlSZWdleE9uSW5wdXQiOnRydWUsImZBdXRvQ2FwdHVyZUNsaWNrcyI6ZmFsc2UsImZBdXRvQ2FwdHVyZUV2ZW50cyI6ZmFsc2UsImZBdXRvQ2FwdHVyZUpzRXJyb3JzIjpmYWxzZSwiZkJyZWFrQnJhbmRpbmdTaWduaW5TdHJpbmciOnRydWUsImZDQkJyYW5kU2hvd1ZhbHVlUHJvcCI6dHJ1ZSwiZkNCU2hvd1NpZ25VcCI6dHJ1ZSwiZkNCVXNlTW9kZXJuQ29icmFuZGluZyI6dHJ1ZSwiZkNoZWNrQXBpQ2FuYXJ5IjpmYWxzZSwiZkNoZWNrUHJvb2ZGb3JBbGlhc2VzIjpmYWxzZSwiZkRlcHJlY2F0ZUhpcExvY2tvdXQiOnRydWUsImZEaXNhYmxlQW5pbWF0aW9uSWZBbmltYXRpb25FbmRVbnN1cHBvcnRlZCI6ZmFsc2UsImZEaXNhYmxlR2N0VXBkYXRlc0ZvckVudHJhIjpmYWxzZSwiZkRpc2FibGVVcGRhdGVkUG9sbGluZ0hvb2siOmZhbHNlLCJmRG9JZkV4aXN0cyI6ZmFsc2UsImZFbmFibGVBcmlhTGl2ZVVwZGF0ZXMiOnRydWUsImZFbmFibGVDbGllbnRCcnNDb25maWciOmZhbHNlLCJmRW5hYmxlQ2xpZW50UGVyZiI6ZmFsc2UsImZFbmFibGVDbGllbnRUZWxlbWV0cnkiOmZhbHNlLCJmRW5hYmxlQ3NzQW5pbWF0aW9uIjp0cnVlLCJmRW5hYmxlRXh0ZXJuYWxIb3N0ZWRQcml2YWN5TGluayI6ZmFsc2UsImZFbmFibGVPbmVEU0NsaWVudFRlbGVtZXRyeSI6dHJ1ZSwiZkVuYWJsZVNob3dQaWNrZXJDcmVkT2JzZXJ2YWJsZSI6ZmFsc2UsImZFbmFibGVVc2VyU3RhdGVGaXgiOmZhbHNlLCJmRml4VUlDcmFzaEZvckFwaVJlcXVlc3RIYW5kbGVyIjpmYWxzZSwiZkZpeFVybFJlc2V0UGFzc3dvcmQiOmZhbHNlLCJmSElQRXJyb3IiOmZhbHNlLCJmSGFzQmFja2dyb3VuZENvbG9yIjpmYWxzZSwiZkhhc0Vycm9yIjpmYWxzZSwiZkhpZGVMZWFybk1vcmVMaW5rIjpmYWxzZSwiZkhpZGVMb2dpbkRlc2MiOmZhbHNlLCJmSGlkZVBob25lQ29iYXNpSW5PdGhlclNpZ25JbiI6dHJ1ZSwiZkluc3RydW1lbnRhdGlvbkVuYWJsZWQiOnRydWUsImZJc0JvdW5kQWNjb3VudCI6ZmFsc2UsImZJc0V4dGVybmFsRmVkZXJhdGlvbkRpc2FsbG93ZWQiOmZhbHNlLCJmSXNGaWRvU3VwcG9ydGVkIjpmYWxzZSwiZklzR2FtaW5nRmxvdyI6ZmFsc2UsImZJc0hvc3RlZCI6ZmFsc2UsImZJc090Y0xvZ2luRGlzYWJsZWQiOmZhbHNlLCJmSXNQYXNza2V5U3VwcG9ydEVuYWJsZWQiOnRydWUsImZJc1BvcHVwVUkiOmZhbHNlLCJmSXNSVExNYXJrZXQiOmZhbHNlLCJmSXNSZW1vdGVDb25uZWN0U2lnbnVwIjpmYWxzZSwiZklzUmVtb3RlTkdDU3VwcG9ydGVkIjp0cnVlLCJmSXNTaW1wbGlmaWVkQ2hpbGRBY2NvdW50Q3JlYXRpb24iOmZhbHNlLCJmSXNVcGRhdGVkQXV0b2NvbXBsZXRlRW5hYmxlZCI6dHJ1ZSwiZklzVjJGbHVlbnRCYWNrZ3JvdW5kRW5hYmxlZCI6dHJ1ZSwiZklzV0xSb290ZWRTaXRlSUQiOmZhbHNlLCJmSXNXcml0ZVdsb3B0Q29va2llRGlzYWxsb3dlZCI6dHJ1ZSwiZktNU0lFbmFibGVkIjpmYWxzZSwiZkxvYWRHYW1lcGFkTmF2aWdhdGlvbk1vZHVsZSI6dHJ1ZSwiZk1NWFFSTmV3RGVzY3JpcHRpb24iOnRydWUsImZPYnNjdXJlZEZlZGVyYXRlZFNpZ25Jbk9wdGlvbnMiOmZhbHNlLCJmUHJlZml4Q29va2llRG9tYWluRW5hYmxlZCI6ZmFsc2UsImZSZW1vdmVNaW5XaWR0aEZyb21MaWdodEJveCI6dHJ1ZSwiZlJlbW92ZVNNU0ZpbHRlckdDVEZpeCI6dHJ1ZSwiZlNob3dCdXR0b25zIjp0cnVlLCJmU2hvd0Nvb2tpZUJhbm5lciI6ZmFsc2UsImZTaG93Q29weURlYnVnRGV0YWlsc0xpbmsiOmZhbHNlLCJmU2hvd0ZvcmdvdFVzZXJuYW1lTGluayI6dHJ1ZSwiZlNob3dMZWFybk1vcmVWMiI6dHJ1ZSwiZlNob3dQdXNoTm90aWZpY2F0aW9ucyI6dHJ1ZSwiZlNob3dQdXNoTm90aWZpY2F0aW9uc0RlcmlzayI6dHJ1ZSwiZlNob3dTaWduSW5PcHRpb25zQXNCdXR0b24iOnRydWUsImZTaG93U2lnbkluV2l0aEZpZG9PblVzZXJuYW1lVmlldyI6dHJ1ZSwiZlNob3dTaWduSW5XaXRoR2l0SHViT25seU9uQ3JlZFBpY2tlciI6dHJ1ZSwiZlNob3dTa3lwZVVzZXJuYW1lSGludCI6ZmFsc2UsImZTaG93U3dpdGNoVXNlciI6dHJ1ZSwiZlNob3dVcGRhdGVkS29yZWFuUHJpdmFjeUZvb3RlciI6dHJ1ZSwiZlN3aXRjaERpc2FtYmlnIjpmYWxzZSwiZlRlbmFudEJyYW5kaW5nQ2RuQWRkRXZlbnRIYW5kbGVycyI6dHJ1ZSwiZlVwZGF0ZUNvbmZpZ0luaXQiOnRydWUsImZVcGdyYWRlRVZDZXJ0Ijp0cnVlLCJmVXNlRmFrZUhJUCI6ZmFsc2UsImZVc2VJbmxpbmVQaG9uZU51bWJlciI6dHJ1ZSwiZlVzZU1pbkhlaWdodCI6dHJ1ZSwiZlVzZVBhc3N3b3JkUGVlayI6ZmFsc2UsImZVc2VSZXNldFB3ZFVybEZvclB3ZFJlcXVpcmVkRXJyIjp0cnVlLCJmVXNlUmVzcG9uc2l2ZVNpemluZyI6dHJ1ZSwiZlVzZVNhbWVTaXRlIjp0cnVlLCJmVXNlV2Vidmlld0ZpZG9DdXN0b21Qcm90b2NvbCI6ZmFsc2UsImZXZWJOZ2NGUyI6ZmFsc2UsImhwZ2lkIjozMywiaHRtbCI6W10sImlBbGxvd2VkSWRlbnRpdGllcyI6MCwiaUFwcGxpY2F0aW9uSW5zaWdodHNFbmFibGVkUGVyY2VudGFnZSI6MCwiaUF1dG9TU09TdGF0ZSI6MCwiaUJhY2tncm91bmRJbWFnZSI6NCwiaUJhbm5lckVudmlyb25tZW50IjowLCJpQmluZFByb3ZpZGVyIjotMSwiaUNsaWVudExvZ0xldmVsIjowLCJpRGVmYXVsdExvZ2luT3B0aW9ucyI6MywiaUZlZFN0YXRlIjowLCJpR2N0RmVkZXJhdGlvbkZsYWdzIjozLCJpTEJvZHlEZWZhdWx0IjowLCJpTG9naW5Nb2RlIjoxLCJpTG9naW5TdHJpbmdzVmFyaWFudElkIjowLCJpTWF4UG9sbEVycm9ycyI6NSwiaU1heFN0YWNrRm9yS25vY2tvdXRBc3luY0NvbXBvbmVudHMiOjEwMDAwLCJpUGF3bkljb24iOjEsImlQb2xsaW5nSW50ZXJ2YWwiOjEsImlQb2xsaW5nVGltZW91dCI6NjAsImlQcm9kdWN0SWNvbiI6MCwiaVByb21vdGVkRmVkQ3JlZFR5cGUiOjAsImlSZXF1ZXN0TENJRCI6MTAzMywiaVJlc2V0UHdkU3RyaW5nSUQiOjEsImlTZXJ2ZXJFeGVjdXRpb25UaW1lIjo2LCJpVVhNb2RlIjoxLCJsb2FkZXIiOnsiY2RuUm9vdHMiOlsiaHR0cHM6Ly9sb2dpbmNkbi5tc2F1dGgubmV0LyIsImh0dHBzOi8vbG9naW5jZG4ubXNmdGF1dGgubmV0LyIsImh0dHBzOi8vbGdpbmNkbm1zZnR1c3dlMi5henVyZWVkZ2UubmV0LyJdfSwib0FwcENvYnJhbmRpbmciOnt9LCJvQ2FwdGNoYUluZm8iOnsic0Fya29zZUVuZm9yY2VtZW50VGltZW91dCI6IjMwMDAwIiwidXJsQXJrb3NlRW5mb3JjZW1lbnQiOiJodHRwczovL2lmcmFtZS5hcmtvc2VsYWJzLmNvbS9CN0Q4OTExQy01Q0M4LUE5QTMtMzVCMC01NTRBQ0VFNjA0REEvaW5kZXguaHRtbD9ta3Q9ZW4iLCJ1cmxEZnAiOiJodHRwczovL2ZwdC5saXZlLmNvbT9zZXNzaW9uX2lkPTFlMGVhNmE2NWI2ZTQ2ZjdiYjkzNmE3MzIxMzQ1MTA5JkN1c3RvbWVySWQ9MzNlMDE5MjEtNGQ2NC00ZjhjLWEwNTUtNWJkYWZmZDVlMzNkJlBhZ2VJZD1TSSIsInVybEhpcENoYWxsZW5nZSI6Imh0dHBzOi8vY2xpZW50LnByb2QucmVwbWFwLm1pY3Jvc29mdC5jb20vR2V0SElQL0dldEhJUC9ISVA/aWQ9MTUwMzQmdHlwZT12aXN1YWwmZmlkPTIwODM1NDE0MjgmcmFuZD0xNzI2NDcxOTkxJm1rdD1FTi1VUyJ9LCJvRmVkU2lnbnVwUG9zdFBhcmFtcyI6bnVsbCwib0dldENyZWRUeXBlUmVzdWx0IjpudWxsLCJvUG9zdCI6e30sIm9XaGl0ZUxibEZvb3RlclR4dE9uZSI6e30sIm9XaGl0ZUxibEZvb3RlclR4dFR3byI6e30sIm9XaGl0ZUxibEZvb3RlclVSTHMiOnt9LCJvV2hpdGVMYmxQcm9wcyI6eyJMb2dvIjoiIiwiTG9nb0FsdFRleHQiOiIiLCJMb2dvVGV4dCI6IiIsIlNob3dXTEhlYWRlciI6dHJ1ZX0sInNBcHBWZXJzaW9uIjoiIiwic0FwcGxpY2F0aW9uSW5zaWdodHNJbnN0cnVtZW50YXRpb25LZXkiOiIiLCJzQXhpc0J1bmRsZVZlcnNpb24iOiI1LjM5NC4xNjIiLCJzQ0JCcmFuZFN1YlRpdGxlIjoiIyNsaTE2IyMjI0IjI0hvdG1haWwjIy9CIyMjI0JSIyNUaGUgc21hcnQgd2F5IHRvIGRvIGVtYWlsIC0gZmFzdCwgZWFzeSBhbmQgcmVsaWFibGUjI2xpOCMjIyNCIyNNZXNzZW5nZXIjIy9CIyMjI0JSIyNTdGF5IGluIHRvdWNoIHdpdGggdGhlIG1vc3QgaW1wb3J0YW50IHBlb3BsZSBpbiB5b3VyIGxpZmUjI2xpMTAjIyMjQiMjU2t5RHJpdmUjIy9CIyMjI0JSIyNGcmVlLCBwYXNzd29yZC1wcm90ZWN0ZWQgb25saW5lIHN0b3JhZ2UiLCJzQ0JCcmFuZFRpdGxlIjoic2lnbiB1cCIsInNDQkhlYWRlclRleHQiOiIiLCJzQ0JVcFR4dDEiOiIiLCJzQ0JVcFR4dDIiOiIiLCJzQ0lEIjoiIiwic0NsaWVudEZsaWdodCI6IiIsInNDbGllbnRJZCI6IiIsInNDbGllbnRSaW5nSWQiOiJSMiIsInNDb2JyYW5kSWQiOiIiLCJzQ29uc3VtZXJEb21haW5zIjoiIiwic0Nvb2tpZURvbWFpbiI6ImxvZ2luLmxpdmUuY29tIiwic0VyclR4dCI6IiIsInNGVE5hbWUiOiJQUEZUIiwic0ZUVGFnIjoiPGlucHV0IHR5cGU9XCJoaWRkZW5cIiBuYW1lPVwiUFBGVFwiIGlkPVwiaTAzMjdcIiB2YWx1ZT1cIi1EbU9JUVdFVWFta3czZUtXSEQ2UGJxRFlNTzVyMlR1UVcydG1RMU9yN090a1RrUmhLVSF4KkQ4Kk5xYVNndnc3M2NSTm40NXVsVWw4dFAhV0FaWUQqZTFweUVHZ09NSk9Wa2pDUXRoWGxtTmRpcTUxaDJyQTZJZnRpT3JkbVpRNXR6cW12Rk9LMW0qRHpnc1hlSVBlVnU0U25SbEY0bk90YnVub1R6ckdqbXp3ZWFySGJVaXZwSTE2dmhKNFNMVk94OUpPMEhvMDBJeHRLd1NDdHRwdGZTbzJIZHR2cDVtMCFOdDgqanhVUnVtYjRMZyFnOTVlaDZENTYhMlZDWk9BUXckJFwiLz4iLCJzRmVkUGFydG5lck5hbWUiOiIiLCJzRmVkUVMiOiJ3YT13c2lnbmluMS4wJnd0cmVhbG09dXJpOldpbmRvd3NMaXZlSUQmd2N0eD1pZCUzRDYzNTM5JTI2Y29udGV4dGlkJTNEQkIwRkYxNjZGMTYxNzM0NCUyNm9waWQlM0QxNzZGRUM3MjM3NDZGMUFDJTI2YmslM0QxNzU3OTc0MTUyIiwic0ZvcndhcmRlZENsaWVudElkIjoiIiwic0hvc3RCdWlsZE51bWJlciI6IjE2LjAuMzA3MzEuMyIsInNOR0NOb25jZSI6Ii1Db0NLWm5MIW9nQ29Eb3JRN3JuUG05OWxGQWRuTTFiT2JLSEdPbFZsQTlUZSo4ZnI0a01HT2VUZVM4RGt1U2VEMGZ5MEgzWDNNamkzWURuWWVsaE1uYmMwaklxTm1jbEd5aUxqN0RDaXl3MVYiLCJzTmV0d29ya1R5cGUiOiIiLCJzUE9TVF9OZXdVc2VyIjoiIiwic1BPU1RfUGFnaW5hdGVkTG9naW5TdGF0ZSI6IiIsInNQT1NUX1BhZ2luYXRlZExvZ2luU3RhdGVSTkdDRGVmYXVsdFR5cGUiOiIiLCJzUE9TVF9QYWdpbmF0ZWRMb2dpblN0YXRlUk5HQ0VudHJvcHkiOiIiLCJzUE9TVF9QYWdpbmF0ZWRMb2dpblN0YXRlUk5HQ1NMSyI6IiIsInNQT1NUX1R5cGUiOiIiLCJzUE9TVF9Vc2VybmFtZSI6IiIsInNQYWdlSWQiOiJpNTAzMCIsInNQcmVmU01TQ291bnRyeSI6IkRFIiwic1ByZWZpbGxVc2VybmFtZSI6IiIsInNQcm9vZkNvbmZpcm0iOiIiLCJzUHJvb2ZUeXBlIjoiIiwic1JhbmRvbUJsb2IiOiJQYXNzcG9yIiwic1Jhd1F1ZXJ5U3RyaW5nIjoiaWQ9NjM1MzkmY29udGV4dGlkPUJCMEZGMTY2RjE2MTczNDQmb3BpZD0xNzZGRUM3MjM3NDZGMUFDJmJrPTE3NTc5NzQxNTIiLCJzUmVxdWVzdENvdW50cnkiOiJERSIsInNTTVNDdHJ5UGhvbmVEYXRhIjoiQUZ+QWZnaGFuaXN0YW5+OTMhISFBTH5BbGJhbmlhfjM1NSEhIURafkFsZ2VyaWF+MjEzISEhQUR+QW5kb3JyYX4zNzYhISFBT35BbmdvbGF+MjQ0ISEhQVF+QW50YXJjdGljYX42NzIhISFBR35BbnRpZ3VhIGFuZCBCYXJidWRhfjEhISFBUn5BcmdlbnRpbmF+NTQhISFBTX5Bcm1lbmlhfjM3NCEhIUFXfkFydWJhfjI5NyEhIUFDfkFzY2Vuc2lvbiBJc2xhbmR+MjQ3ISEhQVV+QXVzdHJhbGlhfjYxISEhQVR+QXVzdHJpYX40MyEhIUFafkF6ZXJiYWlqYW5+OTk0ISEhQlN+QmFoYW1hc34xISEhQkh+QmFocmFpbn45NzMhISFCRH5CYW5nbGFkZXNofjg4MCEhIUJCfkJhcmJhZG9zfjEhISFCWX5CZWxhcnVzfjM3NSEhIUJFfkJlbGdpdW1+MzIhISFCWn5CZWxpemV+NTAxISEhQkp+QmVuaW5+MjI5ISEhQk1+QmVybXVkYX4xISEhQlR+Qmh1dGFufjk3NSEhIUJPfkJvbGl2aWF+NTkxISEhQlF+Qm9uYWlyZX41OTkhISFCQX5Cb3NuaWEgYW5kIEhlcnplZ292aW5hfjM4NyEhIUJXfkJvdHN3YW5hfjI2NyEhIUJWfkJvdXZldCBJc2xhbmR+NDchISFCUn5CcmF6aWx+NTUhISFJT35Ccml0aXNoIEluZGlhbiBPY2VhbiBUZXJyaXRvcnl+NDQhISFWR35Ccml0aXNoIFZpcmdpbiBJc2xhbmRzfjEhISFCTn5CcnVuZWl+NjczISEhQkd+QnVsZ2FyaWF+MzU5ISEhQkZ+QnVya2luYSBGYXNvfjIyNiEhIUJJfkJ1cnVuZGl+MjU3ISEhQ1Z+Q2FibyBWZXJkZX4yMzghISFLSH5DYW1ib2RpYX44NTUhISFDTX5DYW1lcm9vbn4yMzchISFDQX5DYW5hZGF+MSEhIUtZfkNheW1hbiBJc2xhbmRzfjEhISFDRn5DZW50cmFsIEFmcmljYW4gUmVwdWJsaWN+MjM2ISEhVER+Q2hhZH4yMzUhISFDTH5DaGlsZX41NiEhIUNOfkNoaW5hfjg2ISEhQ1h+Q2hyaXN0bWFzIElzbGFuZH42MSEhIUNDfkNvY29zIChLZWVsaW5nKSBJc2xhbmRzfjYxISEhQ09+Q29sb21iaWF+NTchISFLTX5Db21vcm9zfjI2OSEhIUNHfkNvbmdvfjI0MiEhIUNEfkNvbmdvIChEUkMpfjI0MyEhIUNLfkNvb2sgSXNsYW5kc342ODIhISFDUn5Db3N0YSBSaWNhfjUwNiEhIUNJfkPDtHRlIGQnSXZvaXJlfjIyNSEhIUhSfkNyb2F0aWF+Mzg1ISEhQ1V+Q3ViYX41MyEhIUNXfkN1cmHDp2FvfjU5OSEhIUNZfkN5cHJ1c34zNTchISFDWn5DemVjaGlhfjQyMCEhIURLfkRlbm1hcmt+NDUhISFESn5Eamlib3V0aX4yNTMhISFETX5Eb21pbmljYX4xISEhRE9+RG9taW5pY2FuIFJlcHVibGljfjEhISFFQ35FY3VhZG9yfjU5MyEhIUVHfkVneXB0fjIwISEhU1Z+RWwgU2FsdmFkb3J+NTAzISEhR1F+RXF1YXRvcmlhbCBHdWluZWF+MjQwISEhRVJ+RXJpdHJlYX4yOTEhISFFRX5Fc3RvbmlhfjM3MiEhIUVUfkV0aGlvcGlhfjI1MSEhIUZLfkZhbGtsYW5kIElzbGFuZHN+NTAwISEhRk9+RmFyb2UgSXNsYW5kc34yOTghISFGSn5GaWppfjY3OSEhIUZJfkZpbmxhbmR+MzU4ISEhRlJ+RnJhbmNlfjMzISEhR0Z+RnJlbmNoIEd1aWFuYX41OTQhISFQRn5GcmVuY2ggUG9seW5lc2lhfjY4OSEhIUdBfkdhYm9ufjI0MSEhIUdNfkdhbWJpYX4yMjAhISFHRX5HZW9yZ2lhfjk5NSEhIURFfkdlcm1hbnl+NDkhISFHSH5HaGFuYX4yMzMhISFHSX5HaWJyYWx0YXJ+MzUwISEhR1J+R3JlZWNlfjMwISEhR0x+R3JlZW5sYW5kfjI5OSEhIUdEfkdyZW5hZGF+MSEhIUdQfkd1YWRlbG91cGV+NTkwISEhR1V+R3VhbX4xISEhR1R+R3VhdGVtYWxhfjUwMiEhIUdHfkd1ZXJuc2V5fjQ0ISEhR05+R3VpbmVhfjIyNCEhIUdXfkd1aW5lYS1CaXNzYXV+MjQ1ISEhR1l+R3V5YW5hfjU5MiEhIUhUfkhhaXRpfjUwOSEhIUhOfkhvbmR1cmFzfjUwNCEhIUhLfkhvbmcgS29uZyBTQVJ+ODUyISEhSFV+SHVuZ2FyeX4zNiEhIUlTfkljZWxhbmR+MzU0ISEhSU5+SW5kaWF+OTEhISFJRH5JbmRvbmVzaWF+NjIhISFJUn5JcmFufjk4ISEhSVF+SXJhcX45NjQhISFJRX5JcmVsYW5kfjM1MyEhIUlNfklzbGUgb2YgTWFufjQ0ISEhSUx+SXNyYWVsfjk3MiEhIUlUfkl0YWx5fjM5ISEhSk1+SmFtYWljYX4xISEhWEp+SmFuIE1heWVufjQ3ISEhSlB+SmFwYW5+ODEhISFKRX5KZXJzZXl+NDQhISFKT35Kb3JkYW5+OTYyISEhS1p+S2F6YWtoc3Rhbn43ISEhS0V+S2VueWF+MjU0ISEhS0l+S2lyaWJhdGl+Njg2ISEhS1J+S29yZWF+ODIhISFYS35Lb3Nvdm9+MzgzISEhS1d+S3V3YWl0fjk2NSEhIUtHfkt5cmd5enN0YW5+OTk2ISEhTEF+TGFvc344NTYhISFMVn5MYXR2aWF+MzcxISEhTEJ+TGViYW5vbn45NjEhISFMU35MZXNvdGhvfjI2NiEhIUxSfkxpYmVyaWF+MjMxISEhTFl+TGlieWF+MjE4ISEhTEl+TGllY2h0ZW5zdGVpbn40MjMhISFMVH5MaXRodWFuaWF+MzcwISEhTFV+THV4ZW1ib3VyZ34zNTIhISFNT35NYWNhbyBTQVJ+ODUzISEhTUt+Tm9ydGggTWFjZWRvbmlhfjM4OSEhIU1Hfk1hZGFnYXNjYXJ+MjYxISEhTVd+TWFsYXdpfjI2NSEhIU1Zfk1hbGF5c2lhfjYwISEhTVZ+TWFsZGl2ZXN+OTYwISEhTUx+TWFsaX4yMjMhISFNVH5NYWx0YX4zNTYhISFNSH5NYXJzaGFsbCBJc2xhbmRzfjY5MiEhIU1Rfk1hcnRpbmlxdWV+NTk2ISEhTVJ+TWF1cml0YW5pYX4yMjIhISFNVX5NYXVyaXRpdXN+MjMwISEhWVR+TWF5b3R0ZX4yNjIhISFNWH5NZXhpY29+NTIhISFGTX5NaWNyb25lc2lhfjY5MSEhIU1Efk1vbGRvdmF+MzczISEhTUN+TW9uYWNvfjM3NyEhIU1Ofk1vbmdvbGlhfjk3NiEhIU1Ffk1vbnRlbmVncm9+MzgyISEhTVN+TW9udHNlcnJhdH4xISEhTUF+TW9yb2Njb34yMTIhISFNWn5Nb3phbWJpcXVlfjI1OCEhIU1Nfk15YW5tYXJ+OTUhISFOQX5OYW1pYmlhfjI2NCEhIU5Sfk5hdXJ1fjY3NCEhIU5Qfk5lcGFsfjk3NyEhIU5Mfk5ldGhlcmxhbmRzfjMxISEhQU5+TmV0aGVybGFuZHMgQW50aWxsZXMgKEZvcm1lcil+NTk5ISEhTkN+TmV3IENhbGVkb25pYX42ODchISFOWn5OZXcgWmVhbGFuZH42NCEhIU5Jfk5pY2FyYWd1YX41MDUhISFORX5OaWdlcn4yMjchISFOR35OaWdlcmlhfjIzNCEhIU5Vfk5pdWV+NjgzISEhTVB+Tm9ydGhlcm4gTWFyaWFuYSBJc2xhbmRzfjEhISFOT35Ob3J3YXl+NDchISFPTX5PbWFufjk2OCEhIVBLflBha2lzdGFufjkyISEhUFd+UGFsYXV+NjgwISEhUFN+UGFsZXN0aW5pYW4gQXV0aG9yaXR5fjk3MCEhIVBBflBhbmFtYX41MDchISFQR35QYXB1YSBOZXcgR3VpbmVhfjY3NSEhIVBZflBhcmFndWF5fjU5NSEhIVBFflBlcnV+NTEhISFQSH5QaGlsaXBwaW5lc342MyEhIVBMflBvbGFuZH40OCEhIVBUflBvcnR1Z2FsfjM1MSEhIVFBflFhdGFyfjk3NCEhIVJFflLDqXVuaW9ufjI2MiEhIVJPflJvbWFuaWF+NDAhISFSVX5SdXNzaWF+NyEhIVJXflJ3YW5kYX4yNTAhISFYU35TYWJhfjU5OSEhIUtOflNhaW50IEtpdHRzIGFuZCBOZXZpc34xISEhTEN+U2FpbnQgTHVjaWF+MSEhIVBNflNhaW50IFBpZXJyZSBhbmQgTWlxdWVsb25+NTA4ISEhVkN+U2FpbnQgVmluY2VudCBhbmQgdGhlIEdyZW5hZGluZXN+MSEhIVdTflNhbW9hfjY4NSEhIVNNflNhbiBNYXJpbm9+Mzc4ISEhU1R+U8OjbyBUb23DqSBhbmQgUHLDrW5jaXBlfjIzOSEhIVNBflNhdWRpIEFyYWJpYX45NjYhISFTTn5TZW5lZ2FsfjIyMSEhIVJTflNlcmJpYX4zODEhISFTQ35TZXljaGVsbGVzfjI0OCEhIVNMflNpZXJyYSBMZW9uZX4yMzIhISFTR35TaW5nYXBvcmV+NjUhISFYRX5TaW50IEV1c3RhdGl1c341OTkhISFTS35TbG92YWtpYX40MjEhISFTSX5TbG92ZW5pYX4zODYhISFTQn5Tb2xvbW9uIElzbGFuZHN+Njc3ISEhU09+U29tYWxpYX4yNTIhISFaQX5Tb3V0aCBBZnJpY2F+MjchISFTU35Tb3V0aCBTdWRhbn4yMTEhISFFU35TcGFpbn4zNCEhIUxLflNyaSBMYW5rYX45NCEhIVNIflN0IEhlbGVuYSwgQXNjZW5zaW9uLCBhbmQgVHJpc3RhbiBkYSBDdW5oYX4yOTAhISFTRH5TdWRhbn4yNDkhISFTUn5TdXJpbmFtZX41OTchISFTSn5TdmFsYmFyZH40NyEhIVNaflN3YXppbGFuZH4yNjghISFTRX5Td2VkZW5+NDYhISFDSH5Td2l0emVybGFuZH40MSEhIVNZflN5cmlhfjk2MyEhIVRXflRhaXdhbn44ODYhISFUSn5UYWppa2lzdGFufjk5MiEhIVRaflRhbnphbmlhfjI1NSEhIVRIflRoYWlsYW5kfjY2ISEhVEx+VGltb3ItTGVzdGV+NjcwISEhVEd+VG9nb34yMjghISFUS35Ub2tlbGF1fjY5MCEhIVRPflRvbmdhfjY3NiEhIVRUflRyaW5pZGFkIGFuZCBUb2JhZ29+MSEhIVRBflRyaXN0YW4gZGEgQ3VuaGF+MjkwISEhVE5+VHVuaXNpYX4yMTYhISFUUn5UdXJrZXl+OTAhISFUTX5UdXJrbWVuaXN0YW5+OTkzISEhVEN+VHVya3MgYW5kIENhaWNvcyBJc2xhbmRzfjEhISFUVn5UdXZhbHV+Njg4ISEhVU1+VS5TLiBPdXRseWluZyBJc2xhbmRzfjEhISFWSX5VLlMuIFZpcmdpbiBJc2xhbmRzfjEhISFVR35VZ2FuZGF+MjU2ISEhVUF+VWtyYWluZX4zODAhISFBRX5Vbml0ZWQgQXJhYiBFbWlyYXRlc345NzEhISFVS35Vbml0ZWQgS2luZ2RvbX40NCEhIVVTflVuaXRlZCBTdGF0ZXN+MSEhIVVZflVydWd1YXl+NTk4ISEhVVp+VXpiZWtpc3Rhbn45OTghISFWVX5WYW51YXR1fjY3OCEhIVZBflZhdGljYW4gQ2l0eX4zNzkhISFWRX5WZW5lenVlbGF+NTghISFWTn5WaWV0bmFtfjg0ISEhV0Z+V2FsbGlzIGFuZCBGdXR1bmF+NjgxISEhWUV+WWVtZW5+OTY3ISEhWk1+WmFtYmlhfjI2MCEhIVpXflppbWJhYndlfjI2MyIsInNTaWduSW5Vc2VybmFtZSI6IiIsInNTaXRlSWQiOiI2MzUzOSIsInNVbmF1dGhTZXNzaW9uSUQiOiIxZTBlYTZhNjViNmU0NmY3YmI5MzZhNzMyMTM0NTEwOSIsInNlcnZlckRldGFpbHMiOnsicmkiOiJTTjFQRVBGMDAwNEQ4QUYiLCJ2ZXIiOiIxNi4wLjMwNzMxLjMifSwic3RyIjpbXSwic3RyRmVkSW52aXRlQmxvY2tlZE1zZyI6IiN+I3BhcnRuZXJkb21haW4jfiMgZG9lcyd0IHVzZSB0aGlzIHNlcnZpY2UuIFBsZWFzZSBzaWduIGluIHdpdGggYSBNaWNyb3NvZnQgYWNjb3VudCBvciBjcmVhdGUgYSBuZXcgYWNjb3VudC4gPGEgaHJlZj1cIiN+I1dMUGFuZUhlbHBJbnZpdGVCbG9ja2VkVVJMX0xTI34jXCIgaWQ9XCJpZFBhbmVIZWxwSW52aXRlQmxvY2tlZExpbms5XCI+TGVhcm4gTW9yZTwvYT4iLCJzdHJMV0FEaXNjbGFpbWVyTXNnIjoiIiwic3RyT1RDSW5mb01zZyI6IkEgc2luZ2xlLXVzZSBjb2RlIGxldHMgeW91IHNpZ24gaW4gd2l0aG91dCBlbnRlcmluZyB5b3VyIHBhc3N3b3JkLiBUaGlzIGhlbHBzIHByb3RlY3QgeW91ciBhY2NvdW50IHdoZW4geW91J3JlIHVzaW5nIHNvbWVvbmUgZWxzZSdzIFBDLiA8YSBocmVmPVwiaHR0cDovL2V4cGxvcmUubGl2ZS5jb20vd2luZG93cy1saXZlLXNpZ24taW4tc2luZ2xlLXVzZS1jb2RlLWZhcVwiIGlkPVwiaWRQYW5lSGVscE9UQ0luZm9MaW5rOVwiIHRhcmdldD1cIl9ibGFua1wiPkxlYXJuIG1vcmU8L2E+Iiwic3RyT1RDTW9iaWxlSGludE1zZyI6IlVzZSB0aGUgcHJpbWFyeSBwaG9uZSBudW1iZXIgeW91J3ZlIGFzc29jaWF0ZWQgd2l0aCB5b3VyIE1pY3Jvc29mdCBhY2NvdW50LiA8YSBocmVmPVwiaHR0cDovL2V4cGxvcmUubGl2ZS5jb20vd2luZG93cy1saXZlLXNpZ24taW4tc2luZ2xlLXVzZS1jb2RlLWZhcVwiIGlkPVwiaWRQYW5lSGVscE9UQ0luZm9MaW5rOVwiIHRhcmdldD1cIl9ibGFua1wiPkxlYXJuIG1vcmU8L2E+Iiwic3RyT1RDU2Vzc2lvbkV4cGlyZWRNc2ciOiJZb3VyIHNlc3Npb24gaGFzIHRpbWVkIG91dC4gVG8gcmVxdWVzdCBhIHNpbmdsZSB1c2UgY29kZSwgcGxlYXNlIDxhIGhyZWY9XCJqYXZhc2NyaXB0Ok5ld09UQ1JlcXVlc3QoKVwiPnJlZnJlc2ggdGhlIHBhZ2U8L2E+LiIsInN0clNpZ25JbkhlYWRlciI6IlNpZ24gaW4iLCJ1cmxBY2NvdW50UXVlcnkiOiJodHRwczovL2FjY291bnQubGl2ZS5jb20vcXVlcnkuYXNweD91YWlkPTFlMGVhNmE2NWI2ZTQ2ZjdiYjkzNmE3MzIxMzQ1MTA5Jm1rdD1FTi1VUyZsYz0xMDMzJmlkPTYzNTM5IiwidXJsQXBwbGVGZWQiOiIiLCJ1cmxBcHBsaWNhdGlvbkluc2lnaHRzRW5kcG9pbnQiOiIiLCJ1cmxCZWhhdmlvcmFsVGVsZW1ldHJ5U2NyaXB0IjoiIiwidXJsQ0JCcmFuZElGcmFtZSI6Imh0dHBzOi8vc2MuaW1wLmxpdmUuY29tL2NvbnRlbnQvZGFtL2ltcC9zdXJmYWNlcy9tYWlsX3NpZ25pbi92My9hY2NvdW50L0VOLVVTLmh0bWw/aWQ9NjM1MzkmbWt0PUVOLVVTIiwidXJsQ0JCcmFuZExvZ28iOiIiLCJ1cmxDQkJyYW5kVXBzZWxsIjoiIiwidXJsQ0JDdXN0b21KUyI6IiIsInVybENCSGVhZGVySUZyYW1lIjoiIiwidXJsQ0JIZWFkZXJMb2dvIjoiIiwidXJsQ0JQYXJ0bmVyUHJlbG9hZCI6IiIsInVybENhbmNlbCI6IiIsInVybENkbiI6Imh0dHBzOi8vbG9naW5jZG4ubXNmdGF1dGgubmV0L3NoYXJlZC8xLjAvIiwidXJsQ2hhbmdlUGFzc3dvcmQiOiJodHRwczovL2FjY291bnQubGl2ZS5jb20vQ2hhbmdlUGFzc3dvcmQ/dWFpZD0xZTBlYTZhNjViNmU0NmY3YmI5MzZhNzMyMTM0NTEwOSIsInVybENsaWVudEV4cGVyaW1lbnQiOiJodHRwczovL2xvZ2luLmxpdmUuY29tL0dldEV4cGVyaW1lbnRBc3NpZ25tZW50cy5zcmYiLCJ1cmxEaXNhbWJpZ1JlbmFtZSI6IiIsInVybEVWQ2VydFVwZ3JhZGUiOiIiLCJ1cmxGZWQiOiIiLCJ1cmxGZWRDb252ZXJ0UmVuYW1lIjoiaHR0cHM6Ly9hY2NvdW50LmxpdmUuY29tL3NlY3VyaXR5L0xvZ2luU3RhZ2UuYXNweD9sbWlmPTEwMDAmcnU9aHR0cHM6Ly9sb2dpbi5saXZlLmNvbS9sb2dpbi5zcmYlM0ZpZCUzRDYzNTM5JTI2bWt0JTNERU4tVVMlMjZsYyUzRDEwMzMlMjZ1YWlkJTNEMWUwZWE2YTY1YjZlNDZmN2JiOTM2YTczMjEzNDUxMDkmbWt0PUVOLVVTJmxjPTEwMzMmY2JpZD0wJmlkPTYzNTM5JnVhaWQ9MWUwZWE2YTY1YjZlNDZmN2JiOTM2YTczMjEzNDUxMDkiLCJ1cmxGZWRTaWdudXAiOiIiLCJ1cmxGaWRvSGVscCI6IiIsInVybEZpZG9Mb2dpbiI6IiIsInVybEZvb3RlckhlbHAiOiIiLCJ1cmxGb290ZXJQcml2YWN5IjoiaHR0cHM6Ly9sb2dpbi5saXZlLmNvbS9nbHMuc3JmP3VybElEPU1TTlByaXZhY3lTdGF0ZW1lbnQmbWt0PUVOLVVTJnVhaWQ9MWUwZWE2YTY1YjZlNDZmN2JiOTM2YTczMjEzNDUxMDkiLCJ1cmxGb290ZXJUT1UiOiJodHRwczovL2xvZ2luLmxpdmUuY29tL2dscy5zcmY/dXJsSUQ9V2luTGl2ZVRlcm1zT2ZVc2UmbWt0PUVOLVVTJnVhaWQ9MWUwZWE2YTY1YjZlNDZmN2JiOTM2YTczMjEzNDUxMDkiLCJ1cmxGb3Jnb3RVc2VybmFtZSI6Imh0dHBzOi8vYWNjb3VudC5saXZlLmNvbS91c2VybmFtZS9yZWNvdmVyP3dyZXBseT1odHRwczovL2xvZ2luLmxpdmUuY29tL2xvZ2luLnNyZiUzZmxjJTNkMTAzMyUyNmlkJTNkNjM1MzklMjZta3QlM2RFTi1VUyUyNmlkJTNkNjM1MzklMjZjb250ZXh0aWQlM2RCQjBGRjE2NkYxNjE3MzQ0JTI2b3BpZCUzZDE3NkZFQzcyMzc0NkYxQUMlMjZiayUzZDE3NTc5NzQxNTIlMjZ1YWlkJTNkMWUwZWE2YTY1YjZlNDZmN2JiOTM2YTczMjEzNDUxMDkmaWQ9NjM1MzkmbWt0PUVOLVVTJmxjPTEwMzMmdWFpZD0xZTBlYTZhNjViNmU0NmY3YmI5MzZhNzMyMTM0NTEwOSZ1aWZsYXZvcj13ZWIiLCJ1cmxHZXRDcmVkZW50aWFsVHlwZSI6Imh0dHBzOi8vbG9naW4ubGl2ZS5jb20vR2V0Q3JlZGVudGlhbFR5cGUuc3JmP29waWQ9MTc2RkVDNzIzNzQ2RjFBQyZpZD02MzUzOSZpZD02MzUzOSZta3Q9RU4tVVMmbGM9MTAzMyZ1YWlkPTFlMGVhNmE2NWI2ZTQ2ZjdiYjkzNmE3MzIxMzQ1MTA5IiwidXJsR2l0SHViRmVkIjoiaHR0cHM6Ly9naXRodWIuY29tL2xvZ2luL29hdXRoL2F1dGhvcml6ZT9yZXNwb25zZV90eXBlPWNvZGUmY2xpZW50X2lkPWUzN2ZmZGVjMTFjMDI0NWNiMmUwJnNjb3BlPXJlYWQ6dXNlcisrdXNlcjplbWFpbCZyZWRpcmVjdF91cmk9aHR0cHM6Ly9sb2dpbi5saXZlLmNvbS9IYW5kbGVHaXRodWJSZXNwb25zZS5zcmYmYWxsb3dfc2lnbnVwPWZhbHNlJnN0YXRlPTE3NkZFQzcyMzc0NkYxQUMiLCJ1cmxHb1RvQUFERXJyb3IiOiIiLCJ1cmxHb29nbGVGZWQiOiIiLCJ1cmxISVBTY3JpcHQiOiIiLCJ1cmxJUHY2RXhwZXJpbWVudCI6IiIsInVybEltcHJlc3N1bSI6IiIsInVybExpbmtlZEluRmVkIjoiIiwidXJsTG9naW4iOiJodHRwczovL2xvZ2luLmxpdmUuY29tL2xvZ2luLnNyZj9pZD02MzUzOSZpZD02MzUzOSZjb250ZXh0aWQ9QkIwRkYxNjZGMTYxNzM0NCZvcGlkPTE3NkZFQzcyMzc0NkYxQUMmYms9MTc1Nzk3NDE1MiZta3Q9RU4tVVMmbGM9MTAzMyZ1YWlkPTFlMGVhNmE2NWI2ZTQ2ZjdiYjkzNmE3MzIxMzQ1MTA5IiwidXJsTG9zdEF1dGhlbnRpY2F0b3IiOiJodHRwczovL2FjY291bnQubGl2ZS5jb20vUmVzZXRQYXNzd29yZC5hc3B4P3dyZXBseT1odHRwczovL2xvZ2luLmxpdmUuY29tL2xvZ2luLnNyZiUzZmlkJTNkNjM1MzklMjZpZCUzZDYzNTM5JTI2Y29udGV4dGlkJTNkQkIwRkYxNjZGMTYxNzM0NCUyNm9waWQlM2QxNzZGRUM3MjM3NDZGMUFDJTI2YmslM2QxNzU3OTc0MTUyJmlkPTYzNTM5JnVpZmxhdm9yPXdlYiZsb3N0YXV0aGVudGljYXRvcj0xJnVhaWQ9MWUwZWE2YTY1YjZlNDZmN2JiOTM2YTczMjEzNDUxMDkmbWt0PUVOLVVTJmxjPTEwMzMmYms9MTc1Nzk3NDE1MiIsInVybE1TQWNjb3VudEhlbHAiOiJodHRwczovL2dvLm1pY3Jvc29mdC5jb20vZndsaW5rLz9MaW5rSUQ9MjU0NDg2IiwidXJsTWFuYWdlQ3JlZHMiOiIiLCJ1cmxNc2FTdGF0aWNNZUNvbnRyb2wiOiJodHRwczovL2xvZ2luLmxpdmUuY29tL01lLmh0bT92PTMmdWFpZD0xZTBlYTZhNjViNmU0NmY3YmI5MzZhNzMyMTM0NTEwOSIsInVybE5vQ29va2llcyI6Imh0dHBzOi8vbG9naW4ubGl2ZS5jb20vY29va2llc0Rpc2FibGVkLnNyZj91YWlkPTFlMGVhNmE2NWI2ZTQ2ZjdiYjkzNmE3MzIxMzQ1MTA5Jm1rdD1FTi1VUyZsYz0xMDMzIiwidXJsUGhvbmVMaW5rUHJpdmFjeVRlcm1zIjoiaHR0cHM6Ly9nby5taWNyb3NvZnQuY29tL2Z3bGluay9wLz9saW5raWQ9ODUwNzQ5I21haW55b3VycGhvbmVtb2R1bGUmcHJvZmlsZT10cmFuc3BhcmVudExpZ2h0IiwidXJsUG9zdCI6Imh0dHBzOi8vbG9naW4ubGl2ZS5jb20vcHBzZWN1cmUvcG9zdC5zcmY/aWQ9NjM1MzkmY29udGV4dGlkPUJCMEZGMTY2RjE2MTczNDQmb3BpZD0xNzZGRUM3MjM3NDZGMUFDJmJrPTE3NTc5NzQxNTImdWFpZD0xZTBlYTZhNjViNmU0NmY3YmI5MzZhNzMyMTM0NTEwOSZwaWQ9MCIsInVybFBvc3RBYWQiOiIiLCJ1cmxQb3N0TXNhIjoiIiwidXJsUHJvZmlsZVBob3RvIjoiIiwidXJsUmVwb3J0UGFnZUxvYWQiOiIiLCJ1cmxSZXNldFBhc3N3b3JkIjoiaHR0cHM6Ly9hY2NvdW50LmxpdmUuY29tL1Jlc2V0UGFzc3dvcmQuYXNweD93cmVwbHk9aHR0cHM6Ly9sb2dpbi5saXZlLmNvbS9sb2dpbi5zcmYlM2ZpZCUzZDYzNTM5JTI2aWQlM2Q2MzUzOSUyNmNvbnRleHRpZCUzZEJCMEZGMTY2RjE2MTczNDQlMjZvcGlkJTNkMTc2RkVDNzIzNzQ2RjFBQyUyNmJrJTNkMTc1Nzk3NDE1MiZpZD02MzUzOSZ1aWZsYXZvcj13ZWImdWFpZD0xZTBlYTZhNjViNmU0NmY3YmI5MzZhNzMyMTM0NTEwOSZta3Q9RU4tVVMmbGM9MTAzMyZiaz0xNzU3OTc0MTUyIiwidXJsUmVzZXRQYXNzd29yZEFhZCI6IiIsInVybFNlc3Npb25TdGF0ZSI6Imh0dHBzOi8vbG9naW4ubGl2ZS5jb20vR2V0U2Vzc2lvblN0YXRlLnNyZj9pZD02MzUzOSZta3Q9RU4tVVMmbGM9MTAzMyZ1YWlkPTFlMGVhNmE2NWI2ZTQ2ZjdiYjkzNmE3MzIxMzQ1MTA5IiwidXJsU2lnblVwIjoiaHR0cHM6Ly9zaWdudXAubGl2ZS5jb20vc2lnbnVwP2lkPTYzNTM5JmNvbnRleHRpZD1CQjBGRjE2NkYxNjE3MzQ0Jm9waWQ9MTc2RkVDNzIzNzQ2RjFBQyZiaz0xNzU3OTc0MTUyJmNydT1odHRwczovL2xvZ2luLmxpdmUuY29tL2xvZ2luLnNyZiUzZmlkJTNkNjM1MzklMjZjb250ZXh0aWQlM2RCQjBGRjE2NkYxNjE3MzQ0JTI2b3BpZCUzZDE3NkZFQzcyMzc0NkYxQUMmbWt0PUVOLVVTJmxjPTEwMzMmc2w9MSZ1YWlkPTFlMGVhNmE2NWI2ZTQ2ZjdiYjkzNmE3MzIxMzQ1MTA5IiwidXJsU3RheVNpZ25JbiI6Imh0dHBzOi8vbG9naW4ubGl2ZS5jb20vbG9naW4uc3JmP2lkPTYzNTM5JmlkPTYzNTM5JmNvbnRleHRpZD1CQjBGRjE2NkYxNjE3MzQ0Jm9waWQ9MTc2RkVDNzIzNzQ2RjFBQyZta3Q9RU4tVVMmbGM9MTAzMyZiaz0xNzU3OTc0MTUyJnVhaWQ9MWUwZWE2YTY1YjZlNDZmN2JiOTM2YTczMjEzNDUxMDkiLCJ1cmxTd2l0Y2giOiJodHRwczovL2xvZ2luLmxpdmUuY29tL2xvZ291dC5zcmY/aWQ9NjM1MzkmY29udGV4dGlkPUJCMEZGMTY2RjE2MTczNDQmb3BpZD0xNzZGRUM3MjM3NDZGMUFDJnVhaWQ9MWUwZWE2YTY1YjZlNDZmN2JiOTM2YTczMjEzNDUxMDkmcnU9aHR0cHM6Ly9zdG9yYWdlLmxpdmUuY29tL3N0b3JhZ2VzZXJ2aWNlL3Bhc3Nwb3J0L2F1dGguYXNweCUzZnNydSUzZGh0dHBzOiUyNTJmJTI1MmZzdG9yYWdlLmxpdmUuY29tJTI1MmZ1c2VycyUyNTJmMHgxMGE3MTA4MjQ1ODE5MDE0JTI1MmZteXByb2ZpbGUlMjUyZmV4cHJlc3Npb25wcm9maWxlJTI1MmZwcm9maWxlcGhvdG86VXNlclRpbGVTdGF0aWMmYms9MTc1Nzk3NDE1MiZsbT1JIn07Cjwvc2NyaXB0PjxzY3JpcHQgdHlwZT0idGV4dC9qYXZhc2NyaXB0IiBub25jZT0iNjZmd1g1Q3pTZ3gzcjZadnc3WFVtNGRUUEk2WDdmWlFPMjRBOXZCMHV6OD0iPiFmdW5jdGlvbihlLHIpe2Zvcih2YXIgdCBpbiByKWVbdF09clt0XX0odGhpcyxmdW5jdGlvbihlKXtmdW5jdGlvbiByKG4pe2lmKHRbbl0pcmV0dXJuIHRbbl0uZXhwb3J0czt2YXIgbz10W25dPXtleHBvcnRzOnt9LGlkOm4sbG9hZGVkOiExfTtyZXR1cm4gZVtuXS5jYWxsKG8uZXhwb3J0cyxvLG8uZXhwb3J0cyxyKSxvLmxvYWRlZD0hMCxvLmV4cG9ydHN9dmFyIHQ9e307cmV0dXJuIHIubT1lLHIuYz10LHIucD0iIixyKDApfShbZnVuY3Rpb24oZSxyKXshZnVuY3Rpb24oKXtmdW5jdGlvbiBlKCl7cmV0dXJuIGwuJENvbmZpZ3x8bC5TZXJ2ZXJEYXRhfHx7fX1mdW5jdGlvbiByKGUscil7dmFyIHQ9bC4kRGVidWc7dCYmdC5hcHBlbmRMb2cmJihyJiYoZSs9IiAnIisoci5zcmN8fHIuaHJlZnx8IiIpKyInIixlKz0iLCBpZDoiKyhyLmlkfHwiIiksZSs9IiwgYXN5bmM6Iisoci5hc3luY3x8IiIpLGUrPSIsIGRlZmVyOiIrKHIuZGVmZXJ8fCIiKSksdC5hcHBlbmRMb2coZSkpfWZ1bmN0aW9uIHQoKXt2YXIgZT1sLiRCO2lmKHZvaWQgMD09PWMpaWYoZSljPWUuSUU7ZWxzZXt2YXIgcj1sLm5hdmlnYXRvci51c2VyQWdlbnQ7Yz1yLmluZGV4T2YoIk1TSUUgIikhPT0tMXx8ci5pbmRleE9mKCJUcmlkZW50LyIpIT09LTF9cmV0dXJuIGN9ZnVuY3Rpb24gbigpe3ZhciBlPWwuJEI7aWYodm9pZCAwPT09ZilpZihlKWY9ZS5SRV9FZGdlO2Vsc2V7dmFyIHI9bC5uYXZpZ2F0b3IudXNlckFnZW50O2Y9ci5pbmRleE9mKCJFZGdlIikhPT0tMX1yZXR1cm4gZn1mdW5jdGlvbiBvKGUpe3ZhciByPWUuaW5kZXhPZigiPyIpLHQ9cj4tMT9yOmUubGVuZ3RoLG49ZS5sYXN0SW5kZXhPZigiLiIsdCksbz1lLnN1YnN0cmluZyhuLG4raC5sZW5ndGgpLnRvTG93ZXJDYXNlKCk9PT1oO3JldHVybiBvfWZ1bmN0aW9uIGEoKXt2YXIgcj1lKCksdD1yLmxvYWRlcnx8e307cmV0dXJuIHQuc2xSZXBvcnRGYWlsdXJlfHxyLnNsUmVwb3J0RmFpbHVyZXx8ITF9ZnVuY3Rpb24gaSgpe3ZhciByPWUoKSx0PXIubG9hZGVyfHx7fTtyZXR1cm4gdC5yZWRpcmVjdFRvRXJyb3JQYWdlT25Mb2FkRmFpbHVyZXx8ITF9ZnVuY3Rpb24gcygpe3ZhciByPWUoKSx0PXIubG9hZGVyfHx7fTtyZXR1cm4gdC5sb2dCeVRocm93aW5nfHwhMX1mdW5jdGlvbiBkKGUpe2lmKCF0KCkmJiFuKCkpcmV0dXJuITE7dmFyIHI9ZS5zcmN8fGUuaHJlZnx8IiI7aWYoIXIpcmV0dXJuITA7aWYobyhyKSl7dmFyIGEsaSxzO3RyeXthPWUuc2hlZXQsaT1hJiZhLmNzc1J1bGVzLHM9ITF9Y2F0Y2goZSl7cz0hMH1pZihhJiYhaSYmcylyZXR1cm4hMDtpZihhJiZpJiYwPT09aS5sZW5ndGgpcmV0dXJuITB9cmV0dXJuITF9ZnVuY3Rpb24gdSgpe2Z1bmN0aW9uIHQoZSl7dmFyIHI9Zy5nZXRFbGVtZW50c0J5VGFnTmFtZSgiaGVhZCIpWzBdO3IuYXBwZW5kQ2hpbGQoZSl9ZnVuY3Rpb24gbihlLHIsdCxuKXt2YXIgZD1udWxsO3JldHVybiBkPW8oZSk/YShlKToic2NyaXB0Ij09PW4udG9Mb3dlckNhc2UoKT9pKGUpOnMoZSxuKSxyJiYoZC5pZD1yKSwiZnVuY3Rpb24iPT10eXBlb2YgZC5zZXRBdHRyaWJ1dGUmJihkLnNldEF0dHJpYnV0ZSgiY3Jvc3NvcmlnaW4iLCJhbm9ueW1vdXMiKSx0JiYic3RyaW5nIj09dHlwZW9mIHQmJmQuc2V0QXR0cmlidXRlKCJpbnRlZ3JpdHkiLHQpKSxkfWZ1bmN0aW9uIGEoZSl7dmFyIHI9Zy5jcmVhdGVFbGVtZW50KCJsaW5rIik7cmV0dXJuIHIucmVsPSJzdHlsZXNoZWV0IixyLnR5cGU9InRleHQvY3NzIixyLmhyZWY9ZSxyfWZ1bmN0aW9uIGkoZSl7dmFyIHI9Zy5jcmVhdGVFbGVtZW50KCJzY3JpcHQiKSx0PWcucXVlcnlTZWxlY3Rvcigic2NyaXB0W25vbmNlXSIpO2lmKHIudHlwZT0idGV4dC9qYXZhc2NyaXB0IixyLnNyYz1lLHIuZGVmZXI9ITEsci5hc3luYz0hMSx0KXt2YXIgbj10Lm5vbmNlfHx0LmdldEF0dHJpYnV0ZSgibm9uY2UiKTtyLnNldEF0dHJpYnV0ZSgibm9uY2UiLG4pfXJldHVybiByfWZ1bmN0aW9uIHMoZSxyKXt2YXIgdD1nLmNyZWF0ZUVsZW1lbnQocik7cmV0dXJuIHQuc3JjPWUsdH1mdW5jdGlvbiBjKGUscil7aWYoZSYmZS5sZW5ndGg+MCYmcilmb3IodmFyIHQ9MDt0PGUubGVuZ3RoO3QrKylpZihyLmluZGV4T2YoZVt0XSkhPT0tMSlyZXR1cm4hMDtyZXR1cm4hMX1mdW5jdGlvbiBmKHIpe3ZhciB0PWUoKTtpZih0LmNxKXt2YXIgbj1jKEwscik/TDp4O2lmKCEobiYmbi5sZW5ndGg+MSkpcmV0dXJuIHI7Zm9yKHZhciBvPSJodHRwczovLyIsYT0wO2E8bi5sZW5ndGg7YSsrKWlmKHIuaW5kZXhPZihuW2FdKSE9PS0xKXt2YXIgaT1uW2ErMTxuLmxlbmd0aD9hKzE6MF0scz1yLnN1YnN0cmluZyhuW2FdLmxlbmd0aCk7cmV0dXJuIG5bYV0uc3Vic3RyaW5nKDAsby5sZW5ndGgpIT09byYmKGk9bytpLHM9cy5zdWJzdHJpbmcoby5sZW5ndGgpKSxpK3N9cmV0dXJuIHJ9aWYoISh4JiZ4Lmxlbmd0aD4xKSlyZXR1cm4gcjtmb3IodmFyIGQ9MDtkPHgubGVuZ3RoO2QrKylpZigwPT09ci5pbmRleE9mKHhbZF0pKXJldHVybiB4W2QrMTx4Lmxlbmd0aD9kKzE6MF0rci5zdWJzdHJpbmcoeFtkXS5sZW5ndGgpO3JldHVybiByfWZ1bmN0aW9uIGwoZSx0LG4sbyl7cmV0dXJuIHIoIlskTG9hZGVyXTogIisoUi5mYWlsTWVzc2FnZXx8IkZhaWxlZCIpLG8pLGJbZV0ucmV0cnk8eT8oYltlXS5yZXRyeSsrLHYoZSx0LG4pLHZvaWQgdS5fUmVwb3J0RmFpbHVyZShiW2VdLnJldHJ5LGJbZV0uc3JjUGF0aCkpOnZvaWQobiYmbigpKX1mdW5jdGlvbiBoKGUsdCxuLG8pe2lmKGQobykpcmV0dXJuIGwoZSx0LG4sbyk7cigiWyRMb2FkZXJdOiAiKyhSLnN1Y2Nlc3NNZXNzYWdlfHwiTG9hZGVkIiksbyksdihlKzEsdCxuKTt2YXIgYT1iW2VdLm9uU3VjY2VzczsiZnVuY3Rpb24iPT10eXBlb2YgYSYmYShiW2VdLnNyY1BhdGgpfWZ1bmN0aW9uIHYoZSxvLGEpe2lmKGU8Yi5sZW5ndGgpe3ZhciBpPWJbZV07aWYoIWl8fCFpLnNyY1BhdGgpcmV0dXJuIHZvaWQgdihlKzEsbyxhKTtpLnJldHJ5PjAmJihpLnNyY1BhdGg9ZihpLnNyY1BhdGgpLGkub3JpZ0lkfHwoaS5vcmlnSWQ9aS5pZCksaS5pZD1pLm9yaWdJZCsiX1JldHJ5XyIraS5yZXRyeSk7dmFyIHM9bihpLnNyY1BhdGgsaS5pZCxpLmludGVncml0eSxpLnRhZ05hbWUpO3Mub25sb2FkPWZ1bmN0aW9uKCl7aChlLG8sYSxzKX0scy5vbmVycm9yPWZ1bmN0aW9uKCl7bChlLG8sYSxzKX0scy5vbnJlYWR5c3RhdGVjaGFuZ2U9ZnVuY3Rpb24oKXsibG9hZGVkIj09PXMucmVhZHlTdGF0ZT9zZXRUaW1lb3V0KGZ1bmN0aW9uKCl7aChlLG8sYSxzKX0sNTAwKToiY29tcGxldGUiPT09cy5yZWFkeVN0YXRlJiZoKGUsbyxhLHMpfSx0KHMpLHIoIlskTG9hZGVyXTogTG9hZGluZyAnIisoaS5zcmNQYXRofHwiIikrIicsIGlkOiIrKGkuaWR8fCIiKSl9ZWxzZSBvJiZvKCl9dmFyIHA9ZSgpLHk9cC5zbE1heFJldHJ5fHwyLG09cC5sb2FkZXJ8fHt9LHg9bS5jZG5Sb290c3x8W10sTD1tLnRlbmFudEJyYW5kaW5nQ2RuUm9vdHN8fFtdLFI9dGhpcyxiPVtdO1IucmV0cnlPbkVycm9yPSEwLFIuc3VjY2Vzc01lc3NhZ2U9IkxvYWRlZCIsUi5mYWlsTWVzc2FnZT0iRXJyb3IiLFIuQWRkPWZ1bmN0aW9uKGUscix0LG4sbyxhKXtlJiZiLnB1c2goe3NyY1BhdGg6ZSxpZDpyLHJldHJ5Om58fDAsaW50ZWdyaXR5OnQsdGFnTmFtZTpvfHwic2NyaXB0IixvblN1Y2Nlc3M6YX0pfSxSLkFkZEZvclJlbG9hZD1mdW5jdGlvbihlLHIpe3ZhciB0PWUuc3JjfHxlLmhyZWZ8fCIiO1IuQWRkKHQsIkFkZEZvclJlbG9hZCIsZS5pbnRlZ3JpdHksMSxlLnRhZ05hbWUscil9LFIuQWRkSWY9ZnVuY3Rpb24oZSxyLHQpe2UmJlIuQWRkKHIsdCl9LFIuTG9hZD1mdW5jdGlvbihlLHIpe3YoMCxlLHIpfX12YXIgYyxmLGw9d2luZG93LGc9bC5kb2N1bWVudCxoPSIuY3NzIjt1Lk9uPWZ1bmN0aW9uKGUscix0KXtpZighZSl0aHJvdyJUaGUgdGFyZ2V0IGVsZW1lbnQgbXVzdCBiZSBwcm92aWRlZCBhbmQgY2Fubm90IGJlIG51bGwuIjtyP3UuT25FcnJvcihlLHQpOnUuT25TdWNjZXNzKGUsdCl9LHUuT25TdWNjZXNzPWZ1bmN0aW9uKGUsdCl7aWYoIWUpdGhyb3ciVGhlIHRhcmdldCBlbGVtZW50IG11c3QgYmUgcHJvdmlkZWQgYW5kIGNhbm5vdCBiZSBudWxsLiI7aWYoZChlKSlyZXR1cm4gdS5PbkVycm9yKGUsdCk7dmFyIG49ZS5zcmN8fGUuaHJlZnx8IiIsbz1hKCkscz1pKCk7cigiWyRMb2FkZXJdOiBMb2FkZWQiLGUpO3ZhciBjPW5ldyB1O2MuZmFpbE1lc3NhZ2U9IlJlbG9hZCBGYWlsZWQiLGMuc3VjY2Vzc01lc3NhZ2U9IlJlbG9hZCBTdWNjZXNzIixjLkxvYWQobnVsbCxmdW5jdGlvbigpe2lmKG8pdGhyb3ciVW5leHBlY3RlZCBzdGF0ZS4gUmVzb3VyY2VMb2FkZXIuTG9hZCgpIGZhaWxlZCBkZXNwaXRlIGluaXRpYWwgbG9hZCBzdWNjZXNzLiBbJyIrbisiJ10iO3MmJihkb2N1bWVudC5sb2NhdGlvbi5ocmVmPSIvZXJyb3IuYXNweD9lcnI9NTA0Iil9KX0sdS5PbkVycm9yPWZ1bmN0aW9uKGUsdCl7dmFyIG49ZS5zcmN8fGUuaHJlZnx8IiIsbz1hKCkscz1pKCk7aWYoIWUpdGhyb3ciVGhlIHRhcmdldCBlbGVtZW50IG11c3QgYmUgcHJvdmlkZWQgYW5kIGNhbm5vdCBiZSBudWxsLiI7cigiWyRMb2FkZXJdOiBGYWlsZWQiLGUpO3ZhciBkPW5ldyB1O2QuZmFpbE1lc3NhZ2U9IlJlbG9hZCBGYWlsZWQiLGQuc3VjY2Vzc01lc3NhZ2U9IlJlbG9hZCBTdWNjZXNzIixkLkFkZEZvclJlbG9hZChlLHQpLGQuTG9hZChudWxsLGZ1bmN0aW9uKCl7aWYobyl0aHJvdyJGYWlsZWQgdG8gbG9hZCBleHRlcm5hbCByZXNvdXJjZSBbJyIrbisiJ10iO3MmJihkb2N1bWVudC5sb2NhdGlvbi5ocmVmPSIvZXJyb3IuYXNweD9lcnI9NTA0Iil9KSx1Ll9SZXBvcnRGYWlsdXJlKDAsbil9LHUuX1JlcG9ydEZhaWx1cmU9ZnVuY3Rpb24oZSxyKXtpZihzKCkmJiF0KCkpdGhyb3ciW1JldHJ5ICIrZSsiXSBGYWlsZWQgdG8gbG9hZCBleHRlcm5hbCByZXNvdXJjZSBbJyIrcisiJ10sIHJlbG9hZGluZyBmcm9tIGZhbGxiYWNrIENETiBlbmRwb2ludCJ9LGwuJExvYWRlcj11fSgpfV0pKTs8L3NjcmlwdD48bGluayByZWw9InNob3J0Y3V0IGljb24iIGhyZWY9Imh0dHBzOi8vbG9naW5jZG4ubXNmdGF1dGgubmV0LzE2LjAwMC4zMDczMS4zL2ltYWdlcy9mYXZpY29uLmljbyIgLz48c3R5bGUgdHlwZT0idGV4dC9jc3MiIG5vbmNlPSI2NmZ3WDVDelNneDNyNlp2dzdYVW00ZFRQSTZYN2ZaUU8yNEE5dkIwdXo4PSI+Ym9keXtkaXNwbGF5Om5vbmU7fTwvc3R5bGU+PHNjcmlwdCB0eXBlPSJ0ZXh0L2phdmFzY3JpcHQiIG5vbmNlPSI2NmZ3WDVDelNneDNyNlp2dzdYVW00ZFRQSTZYN2ZaUU8yNEE5dkIwdXo4PSI+aWYgKHRvcCAhPSBzZWxmKXt0cnl7dG9wLmxvY2F0aW9uLnJlcGxhY2Uoc2VsZi5sb2NhdGlvbi5ocmVmKTt9Y2F0Y2ggKGUpe319ZWxzZXtkb2N1bWVudC53cml0ZSh1bmVzY2FwZSgnJTNDJTczJykgKyAndHlsZSB0eXBlPSJ0ZXh0L2NzcyIgbm9uY2U9IjY2ZndYNUN6U2d4M3I2WnZ3N1hVbTRkVFBJNlg3ZlpRTzI0QTl2QjB1ejg9Ij5ib2R5e2Rpc3BsYXk6YmxvY2sgIWltcG9ydGFudDt9PC9zdHlsZT4nKTt9PC9zY3JpcHQ+PG5vc2NyaXB0PjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyIgbm9uY2U9IjY2ZndYNUN6U2d4M3I2WnZ3N1hVbTRkVFBJNlg3ZlpRTzI0QTl2QjB1ejg9Ij5ib2R5e2Rpc3BsYXk6YmxvY2sgIWltcG9ydGFudDt9PC9zdHlsZT48L25vc2NyaXB0PjxzY3JpcHQgdHlwZT0idGV4dC9qYXZhc2NyaXB0IiBub25jZT0iNjZmd1g1Q3pTZ3gzcjZadnc3WFVtNGRUUEk2WDdmWlFPMjRBOXZCMHV6OD0iPiFmdW5jdGlvbihlLHIpe2Zvcih2YXIgdCBpbiByKWVbdF09clt0XX0odGhpcyxmdW5jdGlvbihlKXtmdW5jdGlvbiByKG4pe2lmKHRbbl0pcmV0dXJuIHRbbl0uZXhwb3J0czt2YXIgaT10W25dPXtleHBvcnRzOnt9LGlkOm4sbG9hZGVkOiExfTtyZXR1cm4gZVtuXS5jYWxsKGkuZXhwb3J0cyxpLGkuZXhwb3J0cyxyKSxpLmxvYWRlZD0hMCxpLmV4cG9ydHN9dmFyIHQ9e307cmV0dXJuIHIubT1lLHIuYz10LHIucD0iIixyKDApfShbZnVuY3Rpb24oZSxyKXt2YXIgdD13aW5kb3csbj10Lm5hdmlnYXRvcjt0LmdfaVNSU0ZhaWxlZD0wLHQuZ19zU1JTU3VjY2Vzcz0iIixyLlNSU1JldHJ5PWZ1bmN0aW9uKGUscixpLHMsYSl7dmFyIG89MSxjPXVuZXNjYXBlKCIlM0NzY3JpcHQgdHlwZT0ndGV4dC9qYXZhc2NyaXB0JyIpO2EmJihjKz0iIGNyb3Nzb3JpZ2luPSdhbm9ueW1vdXMnIGludGVncml0eT0nIithKyInIiksYys9IiBzcmM9JyI7dmFyIHU9dW5lc2NhcGUoIiclM0UlM0Mvc2NyaXB0JTNFIiksUz1yO2lmKG4mJm4udXNlckFnZW50JiZzJiZzIT09cil7dmFyIGQ9bi51c2VyQWdlbnQudG9Mb3dlckNhc2UoKSxwPWQuaW5kZXhPZigiZWRnZSIpPj0wO2lmKCFwKXt2YXIgZj1kLm1hdGNoKC9jaHJvbWVcLyhbMC05XSspXC4vKSxnPWYmJjI9PT1mLmxlbmd0aCYmIWlzTmFOKGZbMV0pJiZwYXJzZUludChmWzFdKT41NDtnJiYoUz1zKX19dC5nX3NTUlNTdWNjZXNzLmluZGV4T2YoZSk9PT0tMSYmKCJ1bmRlZmluZWQiPT10eXBlb2YgdFtlXT8odC5nX2lTUlNGYWlsZWQ9MSxpPD1vJiZkb2N1bWVudC53cml0ZShjK1MrdSkpOnQuZ19zU1JTU3VjY2Vzcys9ZSsifCIraSsiLCIpfX1dKSk7dmFyIGdfZHRGaXJzdEJ5dGU9bmV3IERhdGUoKTt2YXIgZ19vYmpQYWdlTW9kZSA9IG51bGw7PC9zY3JpcHQ+PC9oZWFkPjxib2R5PjxkaXYgaWQ9InJvb3QiIC8+PHNjcmlwdCB0eXBlPSJ0ZXh0L2phdmFzY3JpcHQiIHNyYz0iaHR0cHM6Ly9sb2dpbmNkbi5tc2Z0YXV0aC5uZXQvc2hhcmVkLzUvanMvbG9naW5fZW5fcktNa0gwamYtcUtxQi1XT1dsY3o5UTIuanMiIGNyb3Nzb3JpZ2luPSJhbm9ueW1vdXMiIGNsYXNzPSJoYW5kbGUtZXJyb3ItdGFnIi8+PC9zY3JpcHQ+PHNjcmlwdCB0eXBlPSJ0ZXh0L2phdmFzY3JpcHQiIG5vbmNlPSI2NmZ3WDVDelNneDNyNlp2dzdYVW00ZFRQSTZYN2ZaUU8yNEE5dkIwdXo4PSI+IWZ1bmN0aW9uKGUsbil7Zm9yKHZhciB0IGluIG4pZVt0XT1uW3RdfSh0aGlzLGZ1bmN0aW9uKGUpe2Z1bmN0aW9uIG4oaSl7aWYodFtpXSlyZXR1cm4gdFtpXS5leHBvcnRzO3ZhciByPXRbaV09e2V4cG9ydHM6e30saWQ6aSxsb2FkZWQ6ITF9O3JldHVybiBlW2ldLmNhbGwoci5leHBvcnRzLHIsci5leHBvcnRzLG4pLHIubG9hZGVkPSEwLHIuZXhwb3J0c312YXIgdD17fTtyZXR1cm4gbi5tPWUsbi5jPXQsbi5wPSIiLG4oMCl9KFtmdW5jdGlvbihlLG4peyFmdW5jdGlvbigpe2Z1bmN0aW9uIGUoZSxuLGkpe3JldHVybntuYW1lOiJJRFVYX0NsaWVudFRlbGVtZXRyeV9QYWdlTG9hZEVycm9ycyIsZGF0YTp7c2VydmljZToiTVNBIixjb3JyZWxhdGlvbklkOmUuc1VuYXV0aFNlc3Npb25JRHx8IiIsYnVuZGxlVmVyc2lvbjplLnNBeGlzQnVuZGxlVmVyc2lvbnx8IiIscmluZ0lkOmUuc0NsaWVudFJpbmdJZHx8IiIscGFnZUlkOmUuc1BhZ2VJZHx8IiIsbWFya2V0OmUuc01rdHx8IiIsdWlGbGF2b3I6ZS5pVVhNb2RlfHwwLHNjZW5hcmlvSWQ6ZS5pU2NlbmFyaW9JZHx8MCxocGdpZDplLmhwZ2lkfHwwLGJyc0RhdGE6bi5pc0Jyc0xvYWRlZHx8IiIsZXJyb3JzOnQuJEVycm9yc3x8W10sYWRkaXRpb25hbEVycm9yTWVzc2FnZTppfHwiIn19fWZ1bmN0aW9uIG4oZSl7cmV0dXJue2luc3RydW1lbnRhdGlvbktleTplLGV4dGVuc2lvbnM6W10sZXh0ZW5zaW9uQ29uZmlnOltdLGNoYW5uZWxDb25maWd1cmF0aW9uOntldmVudHNMaW1pdEluTWVtOjUwfSxwcm9wZXJ0eUNvbmZpZ3VyYXRpb246e2hhc2hJZGVudGlmaWVyczohMCxncGNEYXRhU2hhcmluZ09wdEluOiExfSxjb29raWVDZmc6e2lnbm9yZUNvb2tpZXM6WyJBTk9OIl19fX12YXIgdD13aW5kb3c7aWYodC5TZXJ2ZXJEYXRhJiZ0LlNlcnZlckRhdGEuZkVuYWJsZUNsaWVudEJyc0NvbmZpZyl7dmFyIGk9ZnVuY3Rpb24oaSl7dmFyIHI9dC5TZXJ2ZXJEYXRhfHx7fSxhPSJodHRwczovL2pzLm1vbml0b3IuYXp1cmUuY29tL3NjcmlwdHMvYy9tcy5hbmFseXRpY3MtNC5taW4uanMiLG89dC5CcnNEYXRhfHx7fSxzPSIiO2lmKHIuY2xpZW50RXZlbnRzJiZyLmNsaWVudEV2ZW50cy5hcHBJbnNpZ2h0c0NvbmZpZyYmKHM9ci5jbGllbnRFdmVudHMuYXBwSW5zaWdodHNDb25maWcuaW5zdHJ1bWVudGF0aW9uS2V5fHwiIikscyl7dmFyIGM9ZShyLG8saSksZD10LmRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoInNjcmlwdCIpO2Quc3JjPWEsZC50eXBlPSJ0ZXh0L2phdmFzY3JpcHQiLHQuJEFkZExpc3RlbmVyJiZ0LiRBZGRMaXN0ZW5lcihkLCJsb2FkIixmdW5jdGlvbigpe2lmKCJ1bmRlZmluZWQiIT10eXBlb2Ygb25lRFMmJm9uZURTLkFwcGxpY2F0aW9uSW5zaWdodHMpe3ZhciBlPW5ldyBvbmVEUy5BcHBsaWNhdGlvbkluc2lnaHRzO2UuaW5pdGlhbGl6ZShuKHMpKSxlLnRyYWNrKGMpfX0pLHQuZG9jdW1lbnQuYm9keS5hcHBlbmRDaGlsZChkKX19O3QuQ2hlY2tBbmRSZXBvcnRSZWFjdEJsYW5rUGFnZUVycm9yPWZ1bmN0aW9uKGUpe3ZhciBuPWUmJmUubWF4UG9sbFRpbWVNc3x8MmUzLHQ9NTAwLHI9RGF0ZS5ub3coKSxhPSIjb3V0ZXIsICNpbm5lciwgI3BhZ2VDb250YWluZXIsICN3aXphcmQtdGhlbWVkLWNvbnRhaW5lciIsbz1zZXRJbnRlcnZhbChmdW5jdGlvbigpe3ZhciB0PWRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoYSkscz10JiZ0Lmxlbmd0aD4wLGM9RGF0ZS5ub3coKS1yO3M/Y2xlYXJJbnRlcnZhbChvKTpjPj1uJiYoaShlLmFkZGl0aW9uYWxFcnJvck1lc3NhZ2UpLGNsZWFySW50ZXJ2YWwobykpfSx0KX19ZWxzZSB0LiRBZGRMaXN0ZW5lciYmdC4kQWRkTGlzdGVuZXIodC5kb2N1bWVudCwiRE9NQ29udGVudExvYWRlZCIsZnVuY3Rpb24oKXt2YXIgaT10LlNlcnZlckRhdGF8fHt9LHI9Imh0dHBzOi8vanMubW9uaXRvci5henVyZS5jb20vc2NyaXB0cy9jL21zLmFuYWx5dGljcy00Lm1pbi5qcyIsYT0iIjtpLmNsaWVudEV2ZW50cyYmaS5jbGllbnRFdmVudHMuYXBwSW5zaWdodHNDb25maWcmJihhPWkuY2xpZW50RXZlbnRzLmFwcEluc2lnaHRzQ29uZmlnLmluc3RydW1lbnRhdGlvbktleXx8IiIpLHNldFRpbWVvdXQoZnVuY3Rpb24oKXt2YXIgbz10LkJyc0RhdGF8fHt9LHM9ZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgiI291dGVyLCAjaW5uZXIsICNwYWdlQ29udGFpbmVyLCAjd2l6YXJkLXRoZW1lZC1jb250YWluZXIiKTtpZighKHMmJnMubGVuZ3RoPjB8fCIiPT1hKSl7dmFyIGM9ZShpLG8pLGQ9dC5kb2N1bWVudC5jcmVhdGVFbGVtZW50KCJzY3JpcHQiKTtkLnNyYz1yLGQudHlwZT0idGV4dC9qYXZhc2NyaXB0Iix0LiRBZGRMaXN0ZW5lciYmdC4kQWRkTGlzdGVuZXIoZCwibG9hZCIsZnVuY3Rpb24oKXtpZigidW5kZWZpbmVkIiE9dHlwZW9mIG9uZURTJiZvbmVEUy5BcHBsaWNhdGlvbkluc2lnaHRzKXt2YXIgZT1uZXcgb25lRFMuQXBwbGljYXRpb25JbnNpZ2h0cztlLmluaXRpYWxpemUobihhKSksZS50cmFjayhjKX19KSx0LmRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQoZCl9fSwxZTMpfSl9KCl9XSkpOzwvc2NyaXB0PjwvYm9keT48L2h0bWw+"
        }
    ],
    "nike": [
        {
            "First Name": "Hello OSINT sleuths",
            "Last Name": "lol",
            "Screen Name": "ThankYouForYourInterestInMe",
            "Id": "c899aa7f-3b0e-42bb-b450-478cea7727c4"
        }
    ],
    "plex": [
        {
            "Username": "da5699"
        }
    ],
    "apple": [
        {
            "emails": [
                "d•••••@h•••••.com",
                "dan@harknesslabs.com"
            ],
            "phones": []
        }
    ],
    "fitbit": [
        {
            "Name": "dan s.",
            "Profile Image": "https://static0.fitbit.com/images/profile/defaultProfile_150.png",
            "Id": "5PVBG6"
        }
    ],
    "poshmark": [
        {
            "Username": "dsaltman",
            "Full Name": "Dan Hello osint sleuths",
            "Status": "active",
            "Created At": "2022-11-18T16:26:01Z",
            "Profile Image": "https://di2ponv0v5otw.cloudfront.net/users/2022/11/18/8/t_6377b21aaa7715d10ce92999.jpeg",
            "Country": "United States",
            "Profile Link": "https://poshmark.com/closet/dsaltman"
        }
    ],
    "hibp": [
        "Adobe (2013-10-04)",
        "LinkedIn (2012-05-05)",
        "MySpace (2008-07-01)",
        "Last.fm (2012-03-22)",
        "BTC-E (2014-10-01)",
        "Bitly (2014-05-08)",
        "Disqus (2012-07-01)",
        "Apollo (2018-07-23)",
        "BlankMediaGames (2018-12-28)",
        "Collection #1 (2019-01-07)",
        "Verifications.io (2019-02-25)",
        "GPS Underground (2016-07-01)",
        "Data Enrichment Exposure From PDL Customer (2019-10-16)",
        "Cit0day (2020-11-04)",
        "Gravatar (2020-10-03)",
        "Gemini (2022-12-13)",
        "Trello (2024-01-16)",
        "Not SOCRadar (2024-08-03)"
    ],
    "gravatar": [
        {
            "Display Name": "Hello OSINT Users",
            "Preferred Name": "helloosint",
            "Profile Image": "https://1.gravatar.com/avatar/13283fcf2b87cf9d00f811f6c48a6eb1",
            "Profile Link": "https://gravatar.com/helloosint"
        }
    ],
    "google": [
        {
            "Profile Image": "https://lh3.googleusercontent.com/a-/ALV-UjVOye_qz-nG4WJHLncAa_dCpkic4ML3P2Rr-Ex8ueNU9nlW840",
            "Last Updated": "2023/10/18 21:50:50 (UTC)",
            "Id": "102828605809674527868",
            "Google Maps": "https://www.google.com/maps/contrib/102828605809674527868",
            "Google Plus": "https://web.archive.org/web/*/plus.google.com/102828605809674527868*"
        }
    ],
    "medium": [
        {
            "Id": "eaeff0df4222",
            "Name": "Hello OSINT Sleuths",
            "Bio": "Thank you for your continued interest in me",
            "Has Mastodon?": {
                "mastodon": null,
                "__typename": "LinkedAccounts",
                "id": "eaeff0df4222"
            },
            "Is Book Author?": "False",
            "Followers": 368,
            "Following": 4,
            "Is Suspended?": "False",
            "Partner Program": "False",
            "Profile Link": "https://medium.com/@Hello OSINT Sleuths"
        }
    ],
    "pandora": {
        "Username": "Dan's HerpDerp Mix",
        "Profile Image": "https://pandora.com/static/user/default_images/user_default_d_500x500.png",
        "Profile Link": "https://pandora.com/content/mobile/profile.vm?query=Dan's HerpDerp Mix"
    },
    "private_lookup": [
        {
            "Country": "United States",
            "Address": "miami, florida, united states",
            "Phone Number": "805-XXX-5764",
            "Password": [
                "blahface",
                "D9jkOUKGF04=",
                "blahface!",
                "testing",
                "nothanks",
                "fr0xeles",
                "harknesslabs"
            ],
            "Ips": [
                "67.188.118.164",
                "72.28.143.25",
                "72.28.129.87"
            ],
            "City": "Fort Lauderdale",
            "Language": "English",
            "Username": [
                "harknesslabs (BTC-E)",
                "harkdano (BlankMediaGames)",
                "danblake (Disqus)",
                "dantinychat (Gravatar scrape 2023)",
                "538424019 (MySpace)",
                "dansaltman (Trello)"
            ],
            "Zip Code": "33316",
            "Name": [
                "Daniel Saltman (Apollo)",
                "sighforce (BTC-E)"
            ],
            "Email": "dan@harknesslabs.com"
        }
    ],
    "ea": [
        {
            "Display Name": "b3b6e4db7005d83e"
        }
    ],
    "dropbox": [
        {
            "Display Name": "Dan Hello OSINT Sleuths",
            "Familiar Name": "Dan",
            "Id": "dbid:AAC41vLr3kCYWucpid35pkpJF7FC__D8xzU",
            "Disabled": "False",
            "Email Verified": "True"
        }
    ]
}
  }

  return (
    <div className="privacy-dashboard">
      <header className="dashboard-header">
        <h1>URGENT: Your Data is Being STOLEN</h1>
        <p>⚠️ ACTIVE THREATS DETECTED - Hackers are exploiting your exposed information RIGHT NOW</p>
      </header>

      {loading ? (
        <div className="scanning-section">
          <div className="scanning-animation">
            <div className="scanner-icon">⚠️</div>
            <h2>EMERGENCY SCAN IN PROGRESS...</h2>
            <p>🔍 Detecting active breaches, exposed passwords, and compromised accounts</p>
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
            <div className="scanning-details">
              <div className="scan-item">⚠️ Scanning criminal databases for your stolen data...</div>
              <div className="scan-item">⚠️ Detecting active identity theft attempts...</div>
              <div className="scan-item">🚨 Finding hackers using your information...</div>
            </div>
          </div>
        </div>
      ) : scanComplete && (
        <div className="threat-detected">
          <div className="alert-banner">
            <h2>⚠️ PRIVACY THREATS DETECTED</h2>
            <p>We found serious privacy and security risks associated with your digital footprint</p>
          </div>
        </div>
      )}

      {!effectiveSubscriptionStatus && (passwordLeaks || socialMediaData) && (
        <SubscriptionBanner onSubscribe={() => setIsSubscribed(true)} />
      )}

      <div className="reports-container">
        {passwordLeaks && (
          <PasswordLeakReport 
            data={passwordLeaks} 
            isSubscribed={effectiveSubscriptionStatus}
            email={email}
          />
        )}

        {socialMediaData && (
          <SocialMediaReport 
            data={socialMediaData} 
            isSubscribed={effectiveSubscriptionStatus}
            email={email}
          />
        )}
      </div>
    </div>
  )
}

export default PrivacyDashboard
