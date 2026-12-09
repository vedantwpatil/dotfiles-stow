"use strict";var Ke=Object.create;var F=Object.defineProperty;var Ye=Object.getOwnPropertyDescriptor;var Xe=Object.getOwnPropertyNames;var Je=Object.getPrototypeOf,Ze=Object.prototype.hasOwnProperty;var et=(r,o)=>{for(var e in o)F(r,e,{get:o[e],enumerable:!0})},oe=(r,o,e,t)=>{if(o&&typeof o=="object"||typeof o=="function")for(let a of Xe(o))!Ze.call(r,a)&&a!==e&&F(r,a,{get:()=>o[a],enumerable:!(t=Ye(o,a))||t.enumerable});return r};var ie=(r,o,e)=>(e=r!=null?Ke(Je(r)):{},oe(o||!r||!r.__esModule?F(e,"default",{value:r,enumerable:!0}):e,r)),tt=r=>oe(F({},"__esModule",{value:!0}),r);var xa={};et(xa,{default:()=>Da});module.exports=tt(xa);var p=require("@raycast/api"),ke=require("@raycast/utils"),Z=require("react");var s=require("@raycast/api"),ue=ie(require("react")),P=require("react/jsx-runtime");function at(r,o=100){return r.length>o?r.slice(0,o)+" ...":r}function se(r){let o=r.error,e=()=>{(0,s.launchCommand)({name:s.environment.commandName,type:s.LaunchType.UserInitiated})};return(0,P.jsx)(s.MenuBarExtra,{icon:r.icon,isLoading:r.isLoading,title:r.title,tooltip:r.tooltip,children:o?(0,P.jsx)(C,{title:`Error: ${o}`,icon:{source:s.Icon.Warning},onAction:e}):r.children})}function C(r){return(0,P.jsx)(s.MenuBarExtra.Item,{title:at(r.title),icon:r.icon,subtitle:r.subtitle,shortcut:r.shortcut,onAction:r.onAction,tooltip:r.tooltip})}function rt(r,o){if(!o)return{shown:r,hidden:0};if(ue.default.isValidElement(r))return{shown:[r],hidden:0};let e=r;if(!e||e.length<=0)return{shown:void 0,hidden:0};let t=o||10,a=e.slice(0,t),n=e.length-a.length;return{shown:a,hidden:n}}function nt(r,o){if(!(!r||r.length<=0))return r.join(o)}function W(r){let o=nt([r.title,r.subtitle].filter(n=>n)," "),{shown:e,hidden:t}=rt(r.children,r.maxChildren),a=e===void 0||e.length<=0;return(0,P.jsxs)(s.MenuBarExtra.Section,{title:o,children:[e,t>0&&r.moreElement&&r.moreElement(t),a&&r.emptyElement&&r.emptyElement]})}function pe(){return(0,P.jsx)(s.MenuBarExtra.Item,{title:"Configure Command",shortcut:{macOS:{modifiers:["cmd"],key:","},Windows:{modifiers:["ctrl"],key:","}},icon:s.Icon.Gear,onAction:()=>(0,s.openCommandPreferences)()})}function le(r){let o=r.min||1,e=r.max||100,t=r.default||10,n=(0,s.getPreferenceValues)()[r.name]||"",g=Number(n);return isNaN(g)||g<o||g>e?t:g}var S=require("@raycast/api"),I=require("react/jsx-runtime");var ye=({sortQuery:r,setSortQuery:o,data:e})=>o?(0,I.jsxs)(S.MenuBarExtra.Submenu,{title:"Sort By",icon:S.Icon.ArrowUp,children:[e.filter(({value:t})=>!t.startsWith("sort:reaction")).map(({title:t,value:a})=>(0,I.jsx)(ce,{title:t,value:a,sortQuery:r??"",setSortQuery:o},a||"relevance")),e.some(({value:t})=>t.startsWith("sort:reaction"))&&(0,I.jsx)(S.MenuBarExtra.Section,{title:"Most Reactions",children:e.filter(({value:t})=>t.startsWith("sort:reaction")).map(({title:t,value:a})=>(0,I.jsx)(ce,{title:t,value:a,sortQuery:r??"",setSortQuery:o},a))})]}):(0,I.jsx)(I.Fragment,{}),ce=({title:r,value:o,sortQuery:e,setSortQuery:t})=>(0,I.jsx)(S.MenuBarExtra.Item,{title:r,icon:e===o?{source:S.Icon.CheckCircle,tintColor:S.Color.Green}:S.Icon.Circle,onAction:()=>t(o)});var Ae=require("@raycast/api"),ba=require("lodash");var i=ie(require("graphql-tag")),B=i.default`
  fragment ShortRepositoryFields on Repository {
    id
    defaultBranchRef {
      target {
        oid
      }
    }
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    mergeCommitAllowed
    squashMergeAllowed
    rebaseMergeAllowed
    autoMergeAllowed
  }
`,ot=i.default`
  fragment DiscussionFields on Discussion {
    id
    title
    bodyText
    publishedAt
    repository {
      ...ShortRepositoryFields
    }
    url
    upvoteCount
    category {
      name
      emoji
      emojiHTML
    }
    comments {
      totalCount
    }
    answer {
      bodyText
    }
    author {
      login
      avatarUrl
    }
  }
  ${B}
`,M=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,O=i.default`
  fragment AuthorFields on Actor {
    ... on Bot {
      id
      login
      avatarUrl(size: 64)
    }
    ... on User {
      ...UserFields
    }
    ... on Mannequin {
      id
      login
      avatarUrl(size: 64)
    }
    ... on Organization {
      id
      login
      name
      avatarUrl(size: 64)
    }
    ... on EnterpriseUserAccount {
      id
      login
      name
      avatarUrl(size: 64)
    }
  }
  ${M}
`,j=i.default`
  fragment IssueFields on Issue {
    id
    url
    title
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            id
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    comments(first: 0) {
      totalCount
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
  }
  ${O}
  ${B}
  ${M}
`,it=i.default`
  fragment IssueDetailFields on Issue {
    id
    url
    title
    body
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
        isDefault
      }
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 25) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${O}
  ${B}
  ${M}
`,Se=i.default`
  fragment IssueMentionFields on Issue {
    number
    title
    closed
    stateReason
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,de=i.default`
  fragment PullRequestMentionFields on PullRequest {
    number
    title
    closed
    merged
    isDraft
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,be=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,ut=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,Ie=i.default`
  fragment ProjectFields on ProjectV2 {
    id
    title
    public
    number
    readme
    closed
    shortDescription
    url
    createdAt
    creator {
      ...AuthorFields
    }
    updatedAt
    views(first: 50) {
      totalCount
      nodes {
        ...ProjectViewerFields
      }
    }
    viewerCanClose
    viewerCanUpdate
    viewerCanReopen
  }
  ${O}
  ${ut}
`,Me=i.default`
  fragment PullRequestFields on PullRequest {
    id
    title
    permalink
    merged
    number
    isDraft
    closed
    updatedAt
    mergeable
    milestone {
      id
      title
    }
    reviewDecision
    repository {
      ...ShortRepositoryFields
    }
    headRefName
    headRef {
      name
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewThreads(first: 100) {
      totalCount
      nodes {
        comments(first: 0) {
          totalCount
        }
      }
    }
    reviews(first: 100) {
      totalCount
      nodes {
        bodyText
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
  }
  ${B}
  ${O}
  ${M}
`,st=i.default`
  fragment PullRequestDetailsFields on PullRequest {
    id
    title
    body
    permalink
    merged
    number
    isDraft
    closed
    createdAt
    updatedAt
    additions
    deletions
    mergeable
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    baseRefName
    baseRef {
      name
    }
    headRefName
    headRef {
      name
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
      }
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewRequests(first: 50) {
      totalCount
      nodes {
        requestedReviewer {
          ... on Team {
            id
            teamName: name
            teamAvatarURL: avatarUrl(size: 64)
          }
          ... on User {
            id
            githubUsername: login
            userName: name
            userAvatarURL: avatarUrl(size: 64)
          }
          ... on Mannequin {
            id
            githubUsername: login
            userAvatarURL: avatarUrl(size: 64)
          }
        }
      }
    }
    reviews(first: 10, states: [PENDING, APPROVED, CHANGES_REQUESTED]) {
      totalCount
      nodes {
        state
        author {
          ...AuthorFields
        }
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 20) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${B}
  ${O}
  ${M}
`,pt=i.default`
  fragment PullRequestCommitFields on PullRequest {
    commits(last: $numberOfItems, before: $before) {
      totalCount
      nodes {
        commit {
          id
          authoredDate
          message
          oid
          abbreviatedOid
          author {
            avatarUrl(size: 64)
            name
          }
          statusCheckRollup {
            state
          }
          url
          treeUrl
        }
      }
      pageInfo {
        hasPreviousPage
        startCursor
      }
    }
  }
`,ge=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,K=i.default`
  fragment ExtendedRepositoryFields on Repository {
    id
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    updatedAt
    pushedAt
    stargazerCount
    isArchived
    isFork
    isPrivate
    viewerHasStarred
    primaryLanguage {
      id
      name
      color
    }
  }
`,lt=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,ct=i.default`
  mutation createLinkedBranch($input: CreateLinkedBranchInput!) {
    createLinkedBranch(input: $input) {
      clientMutationId
      linkedBranch {
        ref {
          id
          name
        }
      }
    }
  }
`,yt=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,St=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,dt=i.default`
  query searchDiscussions($query: String!, $numberOfItems: Int!, $after: String) {
    searchDiscussions: search(query: $query, type: DISCUSSION, first: $numberOfItems, after: $after) {
      nodes {
        ...DiscussionFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${ot}
`,bt=i.default`
  query getGitHubDiscussionNumber($filter: String!) {
    search(query: $filter, type: DISCUSSION, first: 1) {
      nodes {
        ... on Discussion {
          number
          url
        }
      }
    }
  }
`,It=i.default`
  query repositoryCollaboratorsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      issue(number: $issueNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${M}
`,Mt=i.default`
  query repositoryProjectsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      issue(number: $issueNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,gt=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${it}
`,mt=i.default`
  query searchIssues($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      nodes {
        ...IssueFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${j}
`,Rt=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${j}
`,At=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,Pt=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Et=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Ct=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Dt=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,xt=i.default`
  mutation createIssue(
    $repositoryId: ID!
    $title: String!
    $body: String!
    $assigneeIds: [ID!]!
    $labelIds: [ID!]!
    $milestoneId: ID
    $issueTypeId: ID
  ) {
    createIssue(
      input: {
        repositoryId: $repositoryId
        title: $title
        body: $body
        assigneeIds: $assigneeIds
        labelIds: $labelIds
        milestoneId: $milestoneId
        issueTypeId: $issueTypeId
      }
    ) {
      issue {
        ...IssueFields
      }
    }
  }
  ${j}
`,ft=i.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${Se}
`,Ut=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${de}
`,_t=i.default`
  query issueOrPullRequestMention($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      issueOrPullRequest(number: $number) {
        __typename
        ... on Issue {
          ...IssueMentionFields
        }
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${Se}
  ${de}
`,vt=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${be}
`,Tt=i.default`
  query viewerRepositoryMentions($numberOfItems: Int!) {
    viewer {
      repositories(
        first: $numberOfItems
        orderBy: { field: PUSHED_AT, direction: DESC }
        ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
      ) {
        nodes {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${be}
`,ht=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,Bt=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${Ie}
`,Ot=i.default`
  query searchPullRequests($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      edges {
        node {
          ...PullRequestFields
        }
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${Me}
`,wt=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${st}
`,qt=i.default`
  query repositoryCollaboratorsForPullRequests(
    $owner: String!
    $name: String!
    $pullRequestNumber: Int!
    $searchQuery: String
  ) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25, query: $searchQuery) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      pullRequest(number: $pullRequestNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${M}
`,Lt=i.default`
  query repositoryProjectsForPullRequests($owner: String!, $name: String!, $pullRequestNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      pullRequest(number: $pullRequestNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,Vt=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${pt}
`,Nt=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ft=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,jt=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,kt=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,zt=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Gt=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Ht=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Qt=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,$t=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,Wt=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,Kt=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,Yt=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,Xt=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Jt=i.default`
  mutation createPullRequest(
    $repositoryId: ID!
    $into: String!
    $from: String!
    $title: String!
    $body: String!
    $isDraft: Boolean!
  ) {
    createPullRequest(
      input: {
        repositoryId: $repositoryId
        baseRefName: $into
        headRefName: $from
        title: $title
        body: $body
        draft: $isDraft
      }
    ) {
      pullRequest {
        id
      }
    }
  }
`,Zt=i.default`
  mutation initPullRequest(
    $pullRequestId: ID!
    $reviewersIds: [ID!]!
    $assigneeIds: [ID!]!
    $labelsIds: [ID!]!
    $milestoneId: ID
  ) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: $reviewersIds }) {
      pullRequest {
        id
        reviewRequests {
          totalCount
        }
      }
    }
    updatePullRequest(
      input: {
        pullRequestId: $pullRequestId
        assigneeIds: $assigneeIds
        labelIds: $labelsIds
        milestoneId: $milestoneId
      }
    ) {
      pullRequest {
        ...PullRequestFields
      }
    }
  }
  ${Me}
`,ea=i.default`
  query searchRepositories($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, first: $numberOfItems, after: $after, type: REPOSITORY) {
      nodes {
        ...ExtendedRepositoryFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${K}
`,ta=i.default`
  query myLatestRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: RepositoryOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      repositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          endCursor
          hasNextPage
        }
      }
    }
  }
  ${K}
`,aa=i.default`
  query milestonesForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      milestones(first: 25, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
    }
  }
`,ra=i.default`
  query commentsForPullRequest($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      pullRequest(number: $number) {
        comments(first: 100) {
          nodes {
            author {
              login
            }
            body
          }
        }
      }
    }
  }
`,na=i.default`
  query dataForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      mergeCommitAllowed
      squashMergeAllowed
      rebaseMergeAllowed
      autoMergeAllowed
      defaultBranchRef {
        id
        name
        target {
          ...CommitFields
        }
      }
      issueTypes(orderBy: { direction: ASC, field: NAME }, first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isEnabled
        }
      }
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50) {
        totalCount
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
      collaborators(first: 50) {
        totalCount
        nodes {
          ...UserFields
        }
      }
      labels(first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isDefault
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          id
          title
        }
      }
      milestones(first: 50, states: OPEN, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
        }
      }
      owner {
        __typename
        ... on Organization {
          projectsV2(first: 50) {
            totalCount
            nodes {
              id
              title
            }
          }
        }
      }
      pullRequestTemplates {
        body
      }
      issueTemplates {
        name
        about
        title
        body
      }
    }
  }
  ${ge}
  ${M}
`,oa=i.default`
  query searchRepositoryBranches($owner: String!, $name: String!, $query: String!) {
    repository(owner: $owner, name: $name) {
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50, query: $query) {
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
    }
  }
  ${ge}
`,ia=i.default`
  query repositoryIssues($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      url
      defaultBranchRef {
        id
        name
        target {
          oid
        }
      }
      issues(first: 50, states: OPEN, orderBy: { field: CREATED_AT, direction: DESC }) {
        nodes {
          ...IssueFields
        }
      }
    }
  }
  ${j}
`,ua=i.default`
  query repositoryReleases($name: String!, $owner: String!, $numberOfItems: Int!, $after: String) {
    repository(name: $name, owner: $owner) {
      ... on Repository {
        releases(first: $numberOfItems, after: $after, orderBy: { field: CREATED_AT, direction: DESC }) {
          nodes {
            ...ReleaseFields
          }
          pageInfo {
            endCursor
            hasNextPage
          }
        }
      }
    }
  }
  ${lt}
`,sa=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,pa=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,la=i.default`
  query myStarredRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: StarOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      starredRepositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
  ${K}
`,ca=i.default`
  query getViewer {
    viewer {
      ...UserFields
      organizations(first: 50) {
        totalCount
        nodes {
          avatarUrl
          login
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          ...ProjectFields
        }
      }
    }
  }
  ${M}
  ${Ie}
`,ya=i.default`
  query getViewerStats {
    viewer {
      ...UserFields
      bio
      company
      location
      url
      websiteUrl
      createdAt
      followers {
        totalCount
      }
      following {
        totalCount
      }
      starredRepositories {
        totalCount
      }
      pullRequestsAuthored: pullRequests {
        totalCount
      }
      pullRequestsMerged: pullRequests(states: [MERGED]) {
        totalCount
      }
      pullRequestsOpen: pullRequests(states: [OPEN]) {
        totalCount
      }
      issuesAuthored: issues {
        totalCount
      }
      issuesOpen: issues(states: [OPEN]) {
        totalCount
      }
      contributionsCollection {
        totalCommitContributions
      }
      publicRepos: repositories(ownerAffiliations: OWNER, privacy: PUBLIC) {
        totalCount
      }
      ownedRepositories: repositories(ownerAffiliations: OWNER) {
        totalCount
      }
    }
    rateLimit {
      remaining
      limit
      used
      resetAt
    }
  }
  ${M}
`,Sa=i.default`
  query getViewerStatsDetails($repositoriesCount: Int = 100) {
    viewer {
      recentPullRequests: pullRequests(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenPullRequests: pullRequests(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      recentIssues: issues(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenIssues: issues(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      ownedRepositories: repositories(
        first: $repositoriesCount
        ownerAffiliations: OWNER
        orderBy: { field: STARGAZERS, direction: DESC }
      ) {
        nodes {
          id
          nameWithOwner
          url
          stargazerCount
          forkCount
        }
      }
      organizations(first: 20) {
        nodes {
          id
          login
          name
          avatarUrl
          url
        }
      }
    }
  }
`,da=(r,o,e,t)=>r();function me(r,o=da){return{createLinkedBranch(e,t,a){return o(n=>r.request({document:ct,variables:e,requestHeaders:{...t,...n},signal:a}),"createLinkedBranch","mutation",e)},createRef(e,t,a){return o(n=>r.request({document:yt,variables:e,requestHeaders:{...t,...n},signal:a}),"createRef","mutation",e)},deleteLinkedBranch(e,t,a){return o(n=>r.request({document:St,variables:e,requestHeaders:{...t,...n},signal:a}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,t,a){return o(n=>r.request({document:dt,variables:e,requestHeaders:{...t,...n},signal:a}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,t,a){return o(n=>r.request({document:bt,variables:e,requestHeaders:{...t,...n},signal:a}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,t,a){return o(n=>r.request({document:It,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,t,a){return o(n=>r.request({document:Mt,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryProjectsForIssues","query",e)},issueDetails(e,t,a){return o(n=>r.request({document:gt,variables:e,requestHeaders:{...t,...n},signal:a}),"issueDetails","query",e)},searchIssues(e,t,a){return o(n=>r.request({document:mt,variables:e,requestHeaders:{...t,...n},signal:a}),"searchIssues","query",e)},issueByNumber(e,t,a){return o(n=>r.request({document:Rt,variables:e,requestHeaders:{...t,...n},signal:a}),"issueByNumber","query",e)},closeIssue(e,t,a){return o(n=>r.request({document:At,variables:e,requestHeaders:{...t,...n},signal:a}),"closeIssue","mutation",e)},reopenIssue(e,t,a){return o(n=>r.request({document:Pt,variables:e,requestHeaders:{...t,...n},signal:a}),"reopenIssue","mutation",e)},changeIssueAssignees(e,t,a){return o(n=>r.request({document:Et,variables:e,requestHeaders:{...t,...n},signal:a}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,t,a){return o(n=>r.request({document:Ct,variables:e,requestHeaders:{...t,...n},signal:a}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,t,a){return o(n=>r.request({document:Dt,variables:e,requestHeaders:{...t,...n},signal:a}),"addIssueToProject","mutation",e)},createIssue(e,t,a){return o(n=>r.request({document:xt,variables:e,requestHeaders:{...t,...n},signal:a}),"createIssue","mutation",e)},searchIssueMentions(e,t,a){return o(n=>r.request({document:ft,variables:e,requestHeaders:{...t,...n},signal:a}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,t,a){return o(n=>r.request({document:Ut,variables:e,requestHeaders:{...t,...n},signal:a}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,t,a){return o(n=>r.request({document:_t,variables:e,requestHeaders:{...t,...n},signal:a}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,t,a){return o(n=>r.request({document:vt,variables:e,requestHeaders:{...t,...n},signal:a}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,t,a){return o(n=>r.request({document:Tt,variables:e,requestHeaders:{...t,...n},signal:a}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,t,a){return o(n=>r.request({document:ht,variables:e,requestHeaders:{...t,...n},signal:a}),"changeProjectStatus","mutation",e)},projectDetails(e,t,a){return o(n=>r.request({document:Bt,variables:e,requestHeaders:{...t,...n},signal:a}),"projectDetails","query",e)},searchPullRequests(e,t,a){return o(n=>r.request({document:Ot,variables:e,requestHeaders:{...t,...n},signal:a}),"searchPullRequests","query",e)},pullRequestDetails(e,t,a){return o(n=>r.request({document:wt,variables:e,requestHeaders:{...t,...n},signal:a}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,t,a){return o(n=>r.request({document:qt,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,t,a){return o(n=>r.request({document:Lt,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,t,a){return o(n=>r.request({document:Vt,variables:e,requestHeaders:{...t,...n},signal:a}),"pullRequestCommits","query",e)},closePullRequest(e,t,a){return o(n=>r.request({document:Nt,variables:e,requestHeaders:{...t,...n},signal:a}),"closePullRequest","mutation",e)},reopenPullRequest(e,t,a){return o(n=>r.request({document:Ft,variables:e,requestHeaders:{...t,...n},signal:a}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,t,a){return o(n=>r.request({document:jt,variables:e,requestHeaders:{...t,...n},signal:a}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,t,a){return o(n=>r.request({document:kt,variables:e,requestHeaders:{...t,...n},signal:a}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,t,a){return o(n=>r.request({document:zt,variables:e,requestHeaders:{...t,...n},signal:a}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,t,a){return o(n=>r.request({document:Gt,variables:e,requestHeaders:{...t,...n},signal:a}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,t,a){return o(n=>r.request({document:Ht,variables:e,requestHeaders:{...t,...n},signal:a}),"addPullRequestToProject","mutation",e)},requestReview(e,t,a){return o(n=>r.request({document:Qt,variables:e,requestHeaders:{...t,...n},signal:a}),"requestReview","mutation",e)},mergePullRequest(e,t,a){return o(n=>r.request({document:$t,variables:e,requestHeaders:{...t,...n},signal:a}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,t,a){return o(n=>r.request({document:Wt,variables:e,requestHeaders:{...t,...n},signal:a}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,t,a){return o(n=>r.request({document:Kt,variables:e,requestHeaders:{...t,...n},signal:a}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,t,a){return o(n=>r.request({document:Yt,variables:e,requestHeaders:{...t,...n},signal:a}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,t,a){return o(n=>r.request({document:Xt,variables:e,requestHeaders:{...t,...n},signal:a}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,t,a){return o(n=>r.request({document:Jt,variables:e,requestHeaders:{...t,...n},signal:a}),"createPullRequest","mutation",e)},initPullRequest(e,t,a){return o(n=>r.request({document:Zt,variables:e,requestHeaders:{...t,...n},signal:a}),"initPullRequest","mutation",e)},searchRepositories(e,t,a){return o(n=>r.request({document:ea,variables:e,requestHeaders:{...t,...n},signal:a}),"searchRepositories","query",e)},myLatestRepositories(e,t,a){return o(n=>r.request({document:ta,variables:e,requestHeaders:{...t,...n},signal:a}),"myLatestRepositories","query",e)},milestonesForRepository(e,t,a){return o(n=>r.request({document:aa,variables:e,requestHeaders:{...t,...n},signal:a}),"milestonesForRepository","query",e)},commentsForPullRequest(e,t,a){return o(n=>r.request({document:ra,variables:e,requestHeaders:{...t,...n},signal:a}),"commentsForPullRequest","query",e)},dataForRepository(e,t,a){return o(n=>r.request({document:na,variables:e,requestHeaders:{...t,...n},signal:a}),"dataForRepository","query",e)},searchRepositoryBranches(e,t,a){return o(n=>r.request({document:oa,variables:e,requestHeaders:{...t,...n},signal:a}),"searchRepositoryBranches","query",e)},repositoryIssues(e,t,a){return o(n=>r.request({document:ia,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryIssues","query",e)},repositoryReleases(e,t,a){return o(n=>r.request({document:ua,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryReleases","query",e)},addStar(e,t,a){return o(n=>r.request({document:sa,variables:e,requestHeaders:{...t,...n},signal:a}),"addStar","mutation",e)},removeStar(e,t,a){return o(n=>r.request({document:pa,variables:e,requestHeaders:{...t,...n},signal:a}),"removeStar","mutation",e)},myStarredRepositories(e,t,a){return o(n=>r.request({document:la,variables:e,requestHeaders:{...t,...n},signal:a}),"myStarredRepositories","query",e)},getViewer(e,t,a){return o(n=>r.request({document:ca,variables:e,requestHeaders:{...t,...n},signal:a}),"getViewer","query",e)},getViewerStats(e,t,a){return o(n=>r.request({document:ya,variables:e,requestHeaders:{...t,...n},signal:a}),"getViewerStats","query",e)},getViewerStatsDetails(e,t,a){return o(n=>r.request({document:Sa,variables:e,requestHeaders:{...t,...n},signal:a}),"getViewerStatsDetails","query",e)}}}var Re=require("@raycast/api");var Pe=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],Ee="sort:updated-desc";var Te=require("@raycast/utils");var Ce=require("@octokit/rest"),De=require("@raycast/api"),xe=require("@raycast/utils"),fe=require("graphql-request");var Y=null,X=null,Ue=null,Ia=(0,De.getPreferenceValues)();function Ma({token:r,type:o}){let e=o==="personal"?`token ${r}`:`bearer ${r}`;Ue=r,Y=me(new fe.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),X=new Ce.Octokit({auth:r})}var _e=xe.OAuthService.github({personalAccessToken:Ia.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Ma});function ve(){if(!Y||!X)throw new Error("GitHub clients not initialized");return{github:Y,octokit:X,token:Ue}}var he=(0,Te.withAccessToken)(_e);var Le=require("@raycast/api"),Ve=require("@raycast/utils"),k=require("date-fns"),Ne=require("lodash");function Be(r,o,{suffix:e="s",withNumber:t=!1}={}){let a=`${o}${r!==1?e:""}`;return t?`${r} ${a}`:a}var J=require("node:child_process");var we=require("node:util"),d=require("@raycast/api"),ga=require("@raycast/utils");var dr=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:d.Color.PrimaryText},shortcut:d.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:d.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:d.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:d.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:d.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:d.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:d.Color.PrimaryText}}];var ma=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],Ra=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],Aa=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],br=ma[0].value,Ir=Ra[0].value,Mr=Aa[0].value;var gr=(0,we.promisify)(J.execFile);var w="\x1B",Oe="\x07",mr=new RegExp(`${w}][^${Oe}${w}]*(?:${Oe}|${w}\\\\)`,"g"),Rr=new RegExp(`${w}\\[[0-9;?]*[A-Za-z]`,"g"),Ar=new RegExp(`${w}\\([0-9A-Za-z]`,"g");function qe(r,o,e){if(e)return`repo:${e}`;let t=o.filter(Boolean);return r==="all"?"":r==="exclude"?t.map(a=>`-repo:${a}`).join(" "):t.map(a=>`repo:${a}`).join(" ")}function Fe({repository:r,sortQuery:o,includeMentioned:e,includeAssigned:t,includeRecentlyClosed:a,includeReviewRequests:n,includeReviewed:g,includeDrafts:z,filterMode:G,repositoryList:E}){let{github:D}=ve(),{data:l,...q}=(0,Ve.useCachedPromise)(async(u,A,m,te,v,ae,re,Ge,He,Qe)=>{let T=`updated:>${(0,k.format)((0,k.subDays)(Date.now(),14),"yyyy-MM-dd")}`,h=Ge?"":"draft:false",$e=qe(He,Qe,u),{includeTeamReviewRequests:We}=(0,Le.getPreferenceValues)(),ne=We?"review-requested":"user-review-requested";return(await Promise.all([`is:pr author:@me archived:false is:open ${h}`,...v?[`is:pr author:@me archived:false is:closed ${T}`]:[],...m?[`is:pr assignee:@me archived:false is:open ${h}`]:[],...m&&v?[`is:pr assignee:@me archived:false is:closed ${T}`]:[],...te?[`is:pr mentions:@me archived:false is:open ${h}`]:[],...te&&v?[`is:pr mentions:@me archived:false is:closed ${T}`]:[],...ae?[`is:pr ${ne}:@me archived:false is:open ${h}`]:[],...ae&&v?[`is:pr ${ne}:@me archived:false is:closed ${T}`]:[],...re?[`is:pr reviewed-by:@me archived:false is:open ${h}`]:[],...re&&v?[`is:pr reviewed-by:@me archived:false is:closed ${T}`]:[]].map(Q=>D.searchPullRequests({query:`${Q} ${A} ${$e}`,numberOfItems:20})))).map(Q=>Q.search.edges?.map($=>$?.node).filter($=>$!=null))},[r,o,t,e,a,n,g,z,G,E]),L,R,V,x,f,y,c,U,N,_;if(l){let u=0;L=l[u++],a&&(R=l[u++]),t&&(V=l[u++],a&&(x=l[u++])),e&&(f=l[u++],a&&(y=l[u++])),n&&(c=l[u++],a&&(U=l[u++])),g&&(N=l[u++],a&&(_=l[u++]))}let H=(0,Ne.uniqBy)([...R||[],...x||[],...y||[],...U||[],..._||[]],"id"),ee=[];function ze(u){let A=u?.filter(m=>!ee.includes(m.id));return ee.push(...A?.map(m=>m.id)??[]),A}return{data:[{type:"Open",pullRequests:L},{type:"Assigned",pullRequests:V},{type:"Mentioned",pullRequests:f},{type:"Review Requests",pullRequests:c},{type:"Reviewed",pullRequests:N},{type:"Recently Closed",pullRequests:H}].filter(u=>u.pullRequests&&u.pullRequests.length>0).map(u=>{let A=ze(u.pullRequests),m=Be(A?.length??0,"pull request",{withNumber:!0});return{...u,subtitle:m,pullRequests:A}}),...q}}var b=require("react/jsx-runtime");async function je(){return(0,p.launchCommand)({name:"my-pull-requests",type:p.LaunchType.UserInitiated})}function Pa(){return le({name:"maxitems"})}function Ea(r){if(r.merged)return"pull-request-merged.svg";if(r.closed)return"pull-request-closed.svg";if(r.isDraft)return"pull-request-draft.svg";if(r.isInMergeQueue)return"pull-request-merge-queue.svg";switch(r.commits.nodes?r.commits.nodes[0]?.commit.statusCheckRollup?.state:null){case"SUCCESS":return p.Icon.Check;case"ERROR":case"FAILURE":return p.Icon.Xmark;case"PENDING":return p.Icon.Clock;default:return"pull-request-open.svg"}}function Ca(){let r=(0,p.getPreferenceValues)(),{showtext:o,includeAssigned:e,includeMentioned:t,includeReviewed:a,includeReviewRequests:n,includeRecentlyClosed:g,includeDrafts:z,useUnreadIndicator:G,repositoryFilterMode:E,repositoryList:D}=r,l=(0,Z.useMemo)(()=>D?D.split(",").map(y=>y.trim()).filter(y=>y.length>0):[],[D]),[q,L]=(0,ke.useCachedState)("sort-query",Ee,{cacheNamespace:"github-my-pr-menu"}),{data:R,isLoading:V}=Fe({repository:null,sortQuery:q,includeAssigned:e,includeMentioned:t,includeRecentlyClosed:g,includeReviewRequests:n,includeReviewed:a,includeDrafts:z,filterMode:E,repositoryList:l}),x=(0,Z.useMemo)(()=>!R||E==="all"||l.length===0?R:R.map(y=>{let c=y.pullRequests?.filter(U=>{if(!U)return!1;let N=U.repository.nameWithOwner,_=l.some(H=>H.toLowerCase()===N.toLowerCase());return E==="include"?_:!_});return{...y,pullRequests:c}}),[R,l,E]),f=x?.reduce((y,c)=>y+(c.pullRequests??[]).length,0);return(0,b.jsxs)(se,{title:o?`${f}`:void 0,icon:{source:`pull-request-open${G&&f>0?"-unread":""}.svg`,tintColor:p.Color.PrimaryText},isLoading:V,children:[x?.map(y=>(0,b.jsx)(W,{title:y.type,maxChildren:Pa(),moreElement:c=>(0,b.jsx)(C,{title:`... ${c} more`,onAction:()=>je()}),emptyElement:(0,b.jsx)(C,{title:"No Pull Requests"}),children:y.pullRequests?.map(c=>c?(0,b.jsx)(C,{title:`#${c.number} ${c.title}`,icon:{source:Ea(c),tintColor:p.Color.PrimaryText},tooltip:c.repository.nameWithOwner,onAction:()=>(0,p.open)(c.permalink)},c.id):null)},y.type)),(0,b.jsxs)(W,{children:[(0,b.jsx)(C,{title:"Open My Pull Requests",icon:p.Icon.AppWindowList,shortcut:p.Keyboard.Shortcut.Common.Open,onAction:()=>je()}),(0,b.jsx)(ye,{sortQuery:q,setSortQuery:L,data:Pe}),(0,b.jsx)(pe,{})]})]})}var Da=he(Ca);
