//Code for audio player playlist feature
audioPlayer();
      function audioPlayer() {
        var currentSong = 0;
        $("#audioPlayer")[0].src = $("#playlist li a")
        [0];
        //$("#audioPlayer")[0].play();
        $("#playlist li a").click(function (e) {
          e.preventDefault();
          $("#audioPlayer")[0].src = this;
          $("#audioPlayer")[0].play();
          $("#playlist li").removeClass("current-song");
          currentSong = $(this).parent().index();
          $(this).parent().addClass("current-song");
        });

        $("#audioPlayer")[0].addEventListener("ended", function () {
          currentSong++;
          if (currentSong == $("#playlist li a").length)
            currentSong = 0;
          $("#playlist li").removeClass("current-song");
          $("#playlist li:eq(" + currentSong + ")").addClass("current-song");
          $("#audioPlayer")[0].src = $("#playlist li a")[currentSong].href;
          $("#audioPlayer")[0].play();
        });
      }

//Old code for I Heartbreak New York songs
  //  <!--<h3>
  //    1. In Your Car
  //    <p>
  //      <audio controls>
  //        <source src="/audio/iheartbreaknewyork/tracks/in_your_car.wav" type="audio/wav">
  //        <source src="/audio/iheartbreaknewyork/wav_masters_copy/in_your_car_master.wav" type="audio/mp3">
  //        Your browser does not support the audio element.
  //      </audio>
  //    </p>
  //    2. I Can't Hide
  //    <p>
  //      <audio controls>
  //        <source src="/audio/iheartbreaknewyork/wav_masters_copy/i_cant_hide_master.wav" type="audio/wav">
  //        <source src="/audio/iheartbreaknewyork/tracks/i_cant_hide.mp3" type="audio/mp3">
  //        Your browser does not support the audio element.
  //      </audio>
  //    </p>
  //    3. All I've Got
  //    <p>
  //      <audio controls>
  //        <source src="/audio/iheartbreaknewyork/wav_masters_copy/all_ive_got_master.wav" type="audio/wav">
  //        Your browser does not support the audio element.
  //      </audio>
  //    </p>
  //    4. Free From Harm
  //    <p>
  //      <audio controls>
  //        <source src="audio/iheartbreaknewyork/tracks/free_from_harm.mp3" type="audio/mp3">
  //        <source src="audio/iheartbreaknewyork/wav_masters_copy/free_from_harm_master.wav" type="audio/wav">
  //        Your browser does not support the audio element.
  //      </audio>
  //    </p>
  //    5. Between Us
  //    <p>
  //      <audio controls>
  //        <source src="audio/iheartbreaknewyork/wav_masters_copy/between_us_master.wav" type="audio/wav">
  //        <source src="audio/iheartbreaknewyork/tracks/between_us.mp3" type="audio/mp3">
  //        Your browser does not support the audio element.
  //      </audio>
  //    </p>
  //    6. Home
  //    <p>
  //      <audio controls>
  //        <source src="audio/iheartbreaknewyork/tracks/home.wav" type="audio/wav">
  //        Your browser does not support the audio element.
  //      </audio>
  //    </p>
  //    7. Cove Hollow Road
  //    <p>
  //      <audio controls>
  //        <source src="audio/iheartbreaknewyork/wav_masters_copy/cove_hollow_road_master.wav" type="audio/wav">
  //        Your browser does not support the audio element.
  //      </audio>
  //    </p>
  //    8. The Privacy of Romance
  //    <p>
  //      <audio controls>
  //        <source src="audio/iheartbreaknewyork/wav_masters_copy/privacy_of_romance_master.wav" type="audio/wav">
  //        Your browser does not support the audio element.
  //      </audio>
  //    </p>
  //  </h3>
  //</center>--></audio>