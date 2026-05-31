@REM ----------------------------------------------------------------------------
@REM Licensed to the Apache Software Foundation (ASF) under one
@REM or more contributor license agreements.  See the NOTICE file
@REM distributed with this work for additional information
@REM regarding copyright ownership.  The ASF licenses this file
@REM to you under the Apache License, Version 2.0 (the
@REM "License"); you may not use this file except in compliance
@REM with the License.  You may obtain a copy of the License at
@REM
@REM    http://www.apache.org/licenses/LICENSE-2.0
@REM
@REM Unless required by applicable law or agreed to in writing,
@REM software distributed under the License is distributed on an
@REM "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
@REM KIND, either express or implied.  See the License for the
@REM specific language governing permissions and limitations
@REM under the License.
@REM ----------------------------------------------------------------------------

@REM ----------------------------------------------------------------------------
@REM Apache Maven Wrapper startup batch script, version 3.3.2
@REM ----------------------------------------------------------------------------

@IF "%__MVNW_ARG0_NAME__%"=="" (SET __MVNW_ARG0_NAME__=%~nx0)
@SET __MVNW_CMD__=
@SET __MVNW_ERROR__=
@SET __MVNW_PWSH_SESSION_FILE__=%TEMP%\%__MVNW_ARG0_NAME__%.session
@IF NOT "%MVNW_REPOURL%" == "" (SET __MVNW_REPO_URL__=%MVNW_REPOURL%) ELSE (SET __MVNW_REPO_URL__=https://repo.maven.apache.org/maven2)

@SET __MVNW_WRAPPER_DIR__=%~dp0.mvn\wrapper

@SET __MVNW_WRAPPER_PROPS__=%__MVNW_WRAPPER_DIR__%\maven-wrapper.properties

@SET /P __MVNW_DISTRIBUTION_URL__=<%__MVNW_WRAPPER_PROPS__% 2>NUL
@SET __MVNW_DISTRIBUTION_URL__=
@FOR /F "usebackq tokens=1,* delims==" %%a IN ("%__MVNW_WRAPPER_PROPS__%") DO (
  IF "%%a"=="distributionUrl" SET __MVNW_DISTRIBUTION_URL__=%%b
)

@IF "%__MVNW_DISTRIBUTION_URL__%"=="" (
  SET __MVNW_ERROR__=distributionUrl not set in %__MVNW_WRAPPER_PROPS__%
  GOTO :mvn_error
)

@SET __MVNW_DISTRIBUTION_URL__=%__MVNW_DISTRIBUTION_URL__: =%
@SET __MVNW_DISTRIBUTION_FILE__=%__MVNW_DISTRIBUTION_URL__:*/=%
@SET __MVNW_DISTRIBUTION_BASEDIR__=%__MVNW_DISTRIBUTION_FILE__:-bin.zip=%

@IF NOT "%MAVEN_USER_HOME%" == "" (
  SET __MVNW_USER_HOME__=%MAVEN_USER_HOME%
) ELSE (
  SET __MVNW_USER_HOME__=%USERPROFILE%\.m2
)

@SET __MVNW_MAVEN_HOME__=%__MVNW_USER_HOME__%\wrapper\dists\%__MVNW_DISTRIBUTION_BASEDIR__%\bin

@IF EXIST "%__MVNW_MAVEN_HOME__%\mvn.cmd" (
  SET __MVNW_CMD__="%__MVNW_MAVEN_HOME__%\mvn.cmd"
  GOTO :mvn_exec
)

@echo Downloading Apache Maven to %__MVNW_USER_HOME__%\wrapper\dists ...
@echo Downloading from: %__MVNW_DISTRIBUTION_URL__%

@powershell -Command ^
  "$wc = New-Object Net.WebClient;" ^
  "if ('%MVNW_USERNAME%' -ne '') {" ^
    "$wc.Credentials = New-Object Net.NetworkCredential('%MVNW_USERNAME%','%MVNW_PASSWORD%');" ^
  "};" ^
  "$dists = '%__MVNW_USER_HOME__%\wrapper\dists';" ^
  "$dest = Join-Path $dists '%__MVNW_DISTRIBUTION_BASEDIR__%';" ^
  "if (!(Test-Path $dest)) { New-Item -ItemType Directory -Force $dest | Out-Null };" ^
  "$zip = Join-Path $dest '%__MVNW_DISTRIBUTION_FILE__%';" ^
  "if (!(Test-Path $zip)) {" ^
    "try { $wc.DownloadFile('%__MVNW_DISTRIBUTION_URL__%', $zip) } catch {" ^
      "Write-Error ('Could not download Maven: ' + $_.Exception.Message); exit 1" ^
    "};" ^
  "};" ^
  "Expand-Archive -Force -Path $zip -DestinationPath $dest;" ^
  "Write-Host 'Maven downloaded successfully.'"

@IF %ERRORLEVEL% NEQ 0 (
  SET __MVNW_ERROR__=Failed to download Maven
  GOTO :mvn_error
)

@REM Find the extracted mvn.cmd
@FOR /D %%d IN ("%__MVNW_USER_HOME__%\wrapper\dists\%__MVNW_DISTRIBUTION_BASEDIR__%\*") DO (
  IF EXIST "%%d\bin\mvn.cmd" SET __MVNW_CMD__="%%d\bin\mvn.cmd"
)

@IF "%__MVNW_CMD__%"=="" (
  SET __MVNW_ERROR__=Could not find mvn.cmd after download
  GOTO :mvn_error
)

:mvn_exec
@SET MAVEN_CMD_LINE_ARGS=%*
@%__MVNW_CMD__% %*
@SET __MVNW_EXIT_CODE__=%ERRORLEVEL%
@EXIT /B %__MVNW_EXIT_CODE__%

:mvn_error
@echo ERROR: %__MVNW_ERROR__%
@EXIT /B 1
