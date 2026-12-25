# PutStudioQuestionRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**text** | **str** | The question (1-1000 characters). | 
**expectation** | **str** | What a good answer looks like (at most 500 characters); an empty one removes it. | [optional] 

## Example

```python
from coa_control_plane_server.models.put_studio_question_request_content import PutStudioQuestionRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of PutStudioQuestionRequestContent from a JSON string
put_studio_question_request_content_instance = PutStudioQuestionRequestContent.from_json(json)
# print the JSON string representation of the object
print(PutStudioQuestionRequestContent.to_json())

# convert the object into a dict
put_studio_question_request_content_dict = put_studio_question_request_content_instance.to_dict()
# create an instance of PutStudioQuestionRequestContent from a dict
put_studio_question_request_content_from_dict = PutStudioQuestionRequestContent.from_dict(put_studio_question_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


