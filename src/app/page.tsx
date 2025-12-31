import React from 'react'

const page = () => {
  return (
    <div><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/ai3.jfif" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “The AI revolution is like giving computers a new "brain" <br/>that can learn from examples, just like we do.<br/> It's changing things because now machines can understand language,<br/> recognize images, and even help make decisions,<br/> making our tools smarter and more helpful.<br/> It's showing up everywhere—from phones that<br/> answer our questions to doctors getting help spotting illnesses.<br/> It's a big shift in how technology works, making it more intuitive and powerful.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        zeenat
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff AI,PAIB, BHOWANA.
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page