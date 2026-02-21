import React, { useState } from "react";
import toast from "react-hot-toast";
import Spinner from "../../helpers/Spinner";
import { __DB } from "../../backend/FirabaseConfig";
import { doc, setDoc } from "firebase/firestore";



const AddAlbum = () => {
  let [isLoading, setIsLoading] = useState(false);
  let [album, setAlbum] = useState({
    albumTitle: "",
    albumPoster: null,
    albumReleaseDate: "",
    albumLanguages: "",
    albumDescription: "",
  });
  let {
    albumTitle,
    albumPoster,
    albumReleaseDate,
    albumLanguages,
    albumDescription,
  } = album;

  let handleAlbumChange = (e) => {
    let value = e.target.value;
    let key = e.target.name;
    setAlbum({ ...album, [key]: value });
  };
  let handleAlbumPosterChange = (e) => {
    let file = e.target.files[0];
    setAlbum({ ...album, albumPoster: file });
  };
  let initialSongData = {
    songName: "",
    songFile: null,
    songThumbnail: null,
    songSingers: "",
    songMood: "",
    songDirector: "",
  };
  let [songs, setSongs] = useState([initialSongData]);
  let addSongs = () => {
    setSongs([...songs, { ...initialSongData }]);
  };
  

  let removeSongs = (ind) => {
    let newSongs = songs.filter((value, index) => index !== ind);
    setSongs(newSongs);
  };

  let handleSongChange = (e, index) => {
    let value = e.target.value;
    let key = e.target.name;
    let copy = [...songs];
    copy[index][key] = value;
    setSongs(copy);
  };
  
  let handleSongFileChange = (e, index) => {
    let file = e.target.files[0];
    let key = e.target.name;
    let copy = [...songs];
    copy[index][key] = file;
    setSongs(copy);
  };

  let handleSubmit = async (e) => {
    e.preventDefault();
    try {
        setIsLoading(true)
        let albumPosterData = new FormData()
        albumPosterData.append("file", albumPoster)
        albumPosterData.append("upload_preset", "Innovators-Hub-Music")
        let posterResponse = await fetch("https://api.cloudinary.com/v1_1/dqhckuke1/image/upload", {
          method: "POST",
          body: albumPosterData
        })
        let posterResult = await posterResponse.json()
        let albumId = posterResult.asset_id;
        let albumPosterURL = posterResult.url
        let albumData = {
          albumId: albumId,
          albumTitle: albumTitle,
          albumLanguages:albumLanguages,
          albumPoster: albumPosterURL,
          albumReleaseDate: albumReleaseDate,
          albumDescription: albumDescription
        }
        console.log(albumData)
        toast.success("Album uploaded successfully")
        console.log(songs);
        

      let songData = []
      await Promise.all(songs.map(async (value, index) => {
        
        
          let songThumbnailData = new FormData();
          songThumbnailData.append("file", value.songThumbnail);
          songThumbnailData.append("upload_preset", "Innovators-Hub-Music");
          let songThumbnailResponse = await fetch(
            "https://api.cloudinary.com/v1_1/dqhckuke1/image/upload",
            {
              method: "POST",
              body: songThumbnailData,
            }
          );
          let songThumbnailResult = await songThumbnailResponse.json();
          let songThumbnailURL = songThumbnailResult.url;
          
        

      
          let songFileData = new FormData();
          songFileData.append("file", value.songFile);
          songFileData.append("upload_preset", "Innovators-Hub-Music");

          let songFileResponse = await fetch(
            "https://api.cloudinary.com/v1_1/dqhckuke1/upload",
            {
              method: "POST",
              body: songFileData,
            }
          );
          let songFileResult = await songFileResponse.json();
          // console.log(songFileResult);

          let songFileURL = songFileResult.url;
          console.log(songFileURL);

          let songFileFormat = songFileResult.format;
          // console.log(songFileFormat);

          let songFileBytes = songFileResult.bytes;
          // console.log(songFileBytes);

          let songFileId = songFileResult.asset_id;
          // console.log(songFileId);

          let songFileDuration = songFileResult.duration;
          // console.log(songFileDuration);
           
         let songPayLoad={
          songId:songFileId,
          songName:value.songName,
          songURL:songFileURL,
          songThumbnailURL:songThumbnailURL,
          songFormat:songFileFormat,
          songBytes:songFileBytes,
          songDuration:songFileDuration,
          songSingers:value.songSingers,
          songMood:value.songMood,
          songDirector:value.songDirector
         }

        
        songData.push(songPayLoad)
       
      }))

      let payLoad = {...albumData,songs:songData}
      console.log(payLoad);

      let album_collection=doc(__DB,"album_collection",albumData.albumId)
      await setDoc(album_collection,payLoad)
      
    } catch (error) {
      console.log(error);
      toast.error(error.message);
      toast.error("an error occured");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section className="h-[100%] w-[100%]  flex justify-center p-6">
      <article className="min-h-[800px] w-[75%] bg-slate-900 rounded-xl p-4 shadow-lg shadow-slate-500/50">
        <h2 className="text-center text-2xl"> Add Album</h2>

        <form className="mt-3" onSubmit={handleSubmit}>
          <h3 className="text-xl">Album Details</h3>

          <article className="mt-3 flex flex-wrap gap-3">
            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="albumTitle" className="block text-[20px]">
                Album Title
              </label>
              <input
                type="text"
                id="albumTitle"
                placeholder="Enter Album Title"
                className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                value={albumTitle}
                name="albumTitle"
                onChange={handleAlbumChange}
              />
            </div>

            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="albumPoster" className="block text-[20px]">
                Album Poster
              </label>
              <input
                type="file"
                id="albumPoster"
                className="outline-none bg-white py-2 px-4 rounded-lg text-black file:bg-slate-700 file:px-3 file:text-white file:rounded-sm file:cursor-pointer"
                name="albumPoster"
                onChange={handleAlbumPosterChange}
              />
            </div>

            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="albumReleaseDate" className="block text-[20px]">
                Release Date
              </label>
              <input
                type="date"
                id="albumReleaseDate"
                placeholder="Enter Release date"
                className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                value={albumReleaseDate}
                name="albumReleaseDate"
                onChange={handleAlbumChange}
              />
            </div>

            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="albumLanguages" className="block text-[20px]">
                Languages
              </label>
              <input
                type="text"
                id="albumLanguages"
                placeholder="Enter Languages"
                className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                value={albumLanguages}
                name="albumLanguages"
                onChange={handleAlbumChange}
              />
            </div>

            <div className="flex flex-col gap-2 w-[98%]">
              <label htmlFor="albumDescription" className="block text-[20px]">
                Album Description
              </label>
              <textarea
                id="albumDescription"
                placeholder="Enter Album Title"
                className="outline-none bg-white py-2 px-4 rounded-lg text-black "
                value={albumDescription}
                name="albumDescription"
                onChange={handleAlbumChange}
              ></textarea>
            </div>
          </article>
          <h3 className="mt-3 text-2xl text-center">Song Details</h3>
          <article className="mt-3 flex flex-col gap-3">
            {songs.map((value, index) => {
              return (
                <section key={index} className="bg-slate-800 rounded-lg p-4">
                  <h4 className="text-center text-xl">Song {index + 1}</h4>
                  <main className="flex flex-wrap gap-3">
                    <div className="flex flex-col gap-2 w-[32%]">
                      <label htmlFor="songName" className="block text-[20px]">
                        Song Name
                      </label>
                      <input
                        type="text"
                        id="songName"
                        placeholder="Enter Song Name"
                        className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                        value={value.songName}
                        name="songName"
                        onChange={(e) => handleSongChange(e, index)}
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-[32%]">
                      <label htmlFor="songFile" className="block text-[20px]">
                        Song File
                      </label>
                      <input
                        type="file"
                        id="songFile"
                        placeholder="Enter Song File"
                        className="outline-none bg-white py-2 px-4 rounded-lg text-black file:bg-slate-700 file:px-3 file:text-white file:rounded-sm file:cursor-pointer"
                        name="songFile"
                        onChange={(e) => handleSongFileChange(e, index)}
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-[32%]">
                      <label
                        htmlFor="songThumbnail"
                        className="block text-[20px]"
                      >
                        Song Thumbnail
                      </label>
                      <input
                        type="file"
                        id="songThumbnail"
                        placeholder="Enter song thumbnail"
                        className="outline-none bg-white py-2 px-4 rounded-lg text-black file:bg-slate-700 file:px-3 file:text-white file:rounded-sm file:cursor-pointer"
                        name="songThumbnail"
                        onChange={(e) => handleSongFileChange(e, index)}
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-[32%]">
                      <label htmlFor="songSingers" className="block text-[20px]">
                        Singers
                      </label>
                      <input
                        type="text"
                        id="songSingers"
                        placeholder="Enter Singers"
                        className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                        name="songSingers"
                        value={value.songSingers}
                        onChange={(e) => handleSongChange(e, index)}
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-[32%]">
                      <label htmlFor="mood" className="block text-[20px]">
                        Mood
                      </label>
                      <input
                        type="text"
                        id="mood"
                        placeholder="Enter mood"
                        className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                        value={value.songMood}
                        name="songMood"
                        onChange={(e) => handleSongChange(e, index)}
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-[32%]">
                      <label htmlFor="director" className="block text-[20px]">
                        Director
                      </label>
                      <input
                        type="text"
                        id="director"
                        placeholder="Enter Director name"
                        className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                        value={value.songDirector}
                        name="songDirector"
                        onChange={(e) => handleSongChange(e, index)}
                      />
                    </div>
                    <div className="flex justify-between w-[100%]">
                      <div>
                        {songs.length - 1 === index && (
                          <input
                            type="button"
                            value="Add Song"
                            className="py-2 px-4 bg-green-600  hover:bg-green-700  cursor-pointer rounded-lg"
                            onClick={addSongs}
                          />
                        )}
                      </div>
                      <div>
                        {songs.length > 1 && (
                          <input
                            type="button"
                            value="Remove Song"
                            className="py-2 px-4 bg-red-600  hover:bg-red-700  cursor-pointer rounded-lg"
                            onClick={() => removeSongs(index)}
                          />
                        )}
                      </div>
                    </div>
                  </main>
                </section>
              );
            })}
          </article>
          <button className="w-[98%] py-2 cursor-pointer bg-blue-600 mt-3 rounded-lg hover:bg-blue-800">
            Upload Album
          </button>
        </form>
      </article>
      {isLoading && <Spinner />}
    </section>
  );
};

export default AddAlbum;